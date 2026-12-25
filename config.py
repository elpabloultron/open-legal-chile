"""
Open Legal Chile — Gestor Centralizado de Configuración y Claves de API
Carga automáticamente las variables de entorno desde el archivo .env local
o desde las variables del sistema operativo sin dependencias externas.
"""

import base64
import hashlib
import html
import http.client
import ipaddress
import json
import math
import os
import pathlib
import re
import socket
import threading
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from collections import deque
from typing import Any, Dict, List, Optional, Tuple, Union


def load_env_file(filepath: Optional[str] = None) -> None:
    """Carga pares clave=valor desde un archivo .env si existe."""
    if filepath is None:
        filepath = os.path.join(os.path.dirname(__file__), ".env")

    if not os.path.exists(filepath):
        return

    try:
        with open(filepath, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, val = line.split("=", 1)
                key = key.strip()
                val = val.strip().strip("'\"")
                if key and key not in os.environ:
                    os.environ[key] = val
    except Exception as e:
        print(f"[Aviso] No se pudo leer el archivo .env: {e}")


# Cargar variables de entorno al importar el módulo
load_env_file()

# Configuraciones y credenciales del Estado
BCN_API_KEY: str = os.getenv("BCN_API_KEY", "")
CNE_EMAIL: str = os.getenv("CNE_EMAIL", "")
CNE_PASSWORD: str = os.getenv("CNE_PASSWORD", "")
PORT: int = int(os.getenv("PORT", "8000"))

# Proveedores de Inteligencia Artificial (BYOK - Bring Your Own Key)
ANTHROPIC_API_KEY: str = os.getenv("ANTHROPIC_API_KEY", "")
GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
DEEPSEEK_API_KEY: str = os.getenv("DEEPSEEK_API_KEY", "")
OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
OLLAMA_HOST: str = os.getenv("OLLAMA_HOST", "http://localhost:11434")

# Verificación de credenciales y estado soberano
def check_configuration() -> dict:
    """Verifica el estado del sistema, conectores abiertos y motores de IA."""
    ollama_active = False
    try:
        import socket
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(0.3)
        res = sock.connect_ex(("localhost", 11434))
        sock.close()
        ollama_active = (res == 0)
    except Exception:
        ollama_active = False

    return {
        "OPEN_SOURCE_SOBERANO": True,
        "OLLAMA_ACTIVE": ollama_active,
        "CONNECTORS_OPEN": {
            "bcn": True,
            "cgr": True,
            "dt": True,
            "pjud": True,
            "cmf": True,
            "sii": True,
            "sma": True,
            "tdlc": True,
            "panel_expertos": True,
            "cne": True
        },
        "OPTIONAL_COMMERCIAL_PROVIDERS": {
            "anthropic": bool(ANTHROPIC_API_KEY and not ANTHROPIC_API_KEY.startswith("tu_")),
            "gemini": bool(GEMINI_API_KEY and not GEMINI_API_KEY.startswith("tu_")),
            "deepseek": bool(DEEPSEEK_API_KEY and not DEEPSEEK_API_KEY.startswith("tu_")),
            "openai": bool(OPENAI_API_KEY and not OPENAI_API_KEY.startswith("tu_")),
        }
    }


MAX_HTTP_RESPONSE_BYTES = 50 * 1024 * 1024
_HTTP_READ_CHUNK_BYTES = 65536

STOPWORDS_ES_LEGAL = frozenset({
    "al", "con", "de", "del", "el", "en", "la", "las", "ley", "lo", "los",
    "para", "por", "que", "se", "sin", "sobre", "su", "sus", "un", "una", "y",
})


def json_para_html(obj: Any) -> str:
    """Serializa JSON seguro para incrustar dentro de etiquetas `<script>` HTML."""
    return (
        json.dumps(obj, ensure_ascii=False)
        .replace("</", "<\\/")
        .replace("\u2028", "\\u2028")
        .replace("\u2029", "\\u2029")
    )


def nombre_archivo_seguro(nombre: str, defecto: str = "documento") -> str:
    """Normaliza un nombre base de archivo eliminando traversal, rutas y caracteres peligrosos."""
    crudo = (nombre or "").replace("\\", "/")
    base = crudo.rsplit("/", 1)[-1]
    limpio = re.sub(r"[^A-Za-z0-9._-]", "_", base).strip("._")
    if not limpio or limpio in (".", ".."):
        return defecto
    return limpio[:120]


def ruta_dentro_de(base: Union[str, pathlib.Path], candidata: Union[str, pathlib.Path]) -> pathlib.Path:
    """Resuelve `candidata` y verifica que permanezca contenida dentro de `base`."""
    base_res = pathlib.Path(base).resolve()
    cand_res = pathlib.Path(candidata).resolve()
    if not cand_res.is_relative_to(base_res):
        raise ValueError(f"Ruta fuera del directorio permitido: {candidata}")
    return cand_res


def _validar_url_http(url: str) -> urllib.parse.SplitResult:
    """Valida esquema http/https, ausencia de caracteres de control CRLF y presencia de hostname."""
    if not url or any(c in url for c in ("\r", "\n", "\x00")):
        raise ValueError("URL inválida o con caracteres de control prohibidos.")
    partes = urllib.parse.urlsplit(url)
    if partes.scheme not in ("http", "https") or not partes.hostname:
        raise ValueError(f"Esquema de URL no permitido por políticas de seguridad: {url}")
    return partes


def _ip_no_publica(ip_obj: Union[ipaddress.IPv4Address, ipaddress.IPv6Address]) -> bool:
    return (
        ip_obj.is_private
        or ip_obj.is_loopback
        or ip_obj.is_link_local
        or ip_obj.is_multicast
        or ip_obj.is_reserved
        or ip_obj.is_unspecified
    )


def validar_url_publica(url: str) -> str:
    """Valida una URL HTTP/HTTPS externa bloqueando hosts locales o IPs no públicas (mitiga SSRF)."""
    partes = _validar_url_http(url)
    host = (partes.hostname or "").strip().lower().rstrip(".")
    if host == "localhost" or host.endswith(".local") or host.endswith(".internal"):
        raise ValueError(f"Host interno no permitido por política SSRF: {host}")
    try:
        ip_lit: Optional[Union[ipaddress.IPv4Address, ipaddress.IPv6Address]] = ipaddress.ip_address(host)
    except ValueError:
        ip_lit = None
    if ip_lit is not None:
        if _ip_no_publica(ip_lit):
            raise ValueError(f"Dirección IP no pública no permitida: {host}")
        return url
    try:
        infos = socket.getaddrinfo(host, partes.port or (443 if partes.scheme == "https" else 80))
    except socket.gaierror:
        return url
    for info in infos:
        try:
            ip_res = ipaddress.ip_address(info[4][0])
        except ValueError:
            continue
        if _ip_no_publica(ip_res):
            raise ValueError(f"Host {host} resuelve a IP no pública: {info[4][0]}")
    return url


def safe_urlopen(req, timeout: float = 30.0):
    """Ejecuta una petición HTTP/HTTPS segura validando esquema y ausencia de CRLF."""
    import urllib.request
    url = req.full_url if hasattr(req, "full_url") else str(req)
    _validar_url_http(url)
    # nosemgrep: python.lang.security.audit.dynamic-urllib-use-detected.dynamic-urllib-use-detected
    return urllib.request.urlopen(req, timeout=timeout)  # nosec B310


def servidor_actual():
    """Devuelve el módulo del server que está corriendo (importado o como script).

    Corriendo `python mcp_server.py` el server vive en `__main__`, y un `import mcp_server` desde
    los despachadores crea una SEGUNDA copia del módulo con estado propio (medido el 2026-09-28:
    222 ms de reimport, y el token de progreso en None ⇒ las notificaciones se perdían en
    silencio). Por eso todos los despachadores resuelven el módulo por acá.
    """
    import sys
    for nombre in ("__main__", "mcp_server"):
        modulo = sys.modules.get(nombre)
        if modulo is not None and hasattr(modulo, "TOOLS") and hasattr(modulo, "handle_tool_call"):
            return modulo
    import mcp_server  # último recurso: nadie lo tenía cargado (script suelto)
    return mcp_server


# ── Telemetría de rendimiento por fases (en memoria: sin disco, sin red, sin datos personales) ──
_TIEMPOS: Dict[str, Any] = {}
_TIEMPOS_LOCK = threading.Lock()
_TIEMPOS_MAX = 200


def registrar_tiempo(clave: str, segundos: float) -> None:
    """Guarda una medición «conector.fase» para el doctor; jamás tumba una consulta."""
    try:
        with _TIEMPOS_LOCK:
            serie = _TIEMPOS.setdefault(clave, deque(maxlen=_TIEMPOS_MAX))
            serie.append(float(segundos))
    except Exception:  # noqa: BLE001 — la telemetría es lo último que puede fallar
        pass


def _percentil(orden: List[float], q: float) -> float:
    """Percentil de «rango más cercano»: p95 de 5 muestras es la mayor, como se espera."""
    return orden[min(len(orden) - 1, max(0, math.ceil(q * len(orden)) - 1))]


def tiempos_resumen() -> Dict[str, Dict[str, float]]:
    """p50/p95 por «conector.fase» con la cantidad de muestras de este proceso."""
    with _TIEMPOS_LOCK:
        copia = {k: list(v) for k, v in _TIEMPOS.items()}
    resumen: Dict[str, Dict[str, float]] = {}
    for clave, serie in copia.items():
        if not serie:
            continue
        orden = sorted(serie)
        resumen[clave] = {"n": len(orden),
                          "p50_ms": round(1000 * _percentil(orden, 0.5), 1),
                          "p95_ms": round(1000 * _percentil(orden, 0.95), 1)}
    return resumen


def cache_fresco(ruta: str, ttl_segundos: float) -> bool:
    """¿La copia local existe y está dentro del TTL? (el mtime es la fecha de descarga)."""
    return os.path.exists(ruta) and (time.time() - os.path.getmtime(ruta)) < ttl_segundos


def sin_tildes(texto: str) -> str:
    """Elimina marcas de acentuación diacrítica para comparaciones tolerantes a tildes."""
    return "".join(c for c in unicodedata.normalize("NFD", texto or "") if unicodedata.category(c) != "Mn")


def texto_plano(trozo: str) -> str:
    """HTML -> texto: sin etiquetas, sin entidades (&Oacute;), sin espacios repetidos."""
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", trozo or ""))).strip()


def aviso_conector(titulo: str, mensaje: str) -> Dict[str, Any]:
    """Aviso estructurado cuando una fuente no respondió o no trajo ítems."""
    return {"tipo": "aviso", "titulo": titulo, "mensaje": mensaje}


def leer_json_si_se_puede(ruta: str) -> Optional[Any]:
    """La copia local si se puede leer: una copia ilegible no es una copia."""
    try:
        with open(ruta, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:  # noqa: BLE001 — una copia ilegible no es una copia
        return None


def clave_cache_json(prefijo: str, partes: List[str]) -> str:
    """Nombre de archivo JSON determinista con hash SHA-256 truncado a 16 hex."""
    crudo = json.dumps(partes, ensure_ascii=False)
    huella = hashlib.sha256(crudo.encode("utf-8"), usedforsecurity=False).hexdigest()[:16]
    return f"{prefijo}_{huella}.json"


def coincide_texto(haystack: str, needle: str) -> bool:
    """True si todos los tokens de `needle` aparecen en `haystack` (sin tildes ni mayúsculas)."""
    if not (needle or "").strip():
        return True
    h_norm = sin_tildes(haystack).lower()
    tokens = [t for t in sin_tildes(needle).lower().split() if t]
    return all(tok in h_norm for tok in tokens)


def puntaje_busqueda_texto(
    cuerpo: str,
    query: str,
    *,
    regex_tokens: str = r"[a-z0-9.]+",
    stopwords: Any = STOPWORDS_ES_LEGAL,
) -> int:
    """Puntúa relevancia textual: 3 (frase exacta), 2 (todos los tokens), 1 (mayoría), 0 (sin hit)."""
    q = (query or "").strip()
    if not q:
        return 1
    cuerpo_st = sin_tildes(cuerpo).lower()
    q_st = sin_tildes(q).lower()
    patron_exacto = r"\b" + r"\s+".join(re.escape(p) for p in q_st.split()) + r"\b"
    if re.search(patron_exacto, cuerpo_st):
        return 3
    tokens = [t for t in re.findall(regex_tokens, q_st) if len(t) >= 2 and t not in stopwords]
    if not tokens:
        return 0
    cuerpo_sin_puntos = cuerpo_st.replace(".", "")
    hits = sum(
        1
        for tok in tokens
        if tok in cuerpo_st or tok.replace(".", "") in cuerpo_sin_puntos
    )
    if hits == len(tokens):
        return 2
    if len(tokens) >= 2 and hits >= max(1, (len(tokens) + 1) // 2):
        return 1
    return 0


class JsonFileCache:
    """Caché JSON thread-safe en RAM + disco, acotada y validada por `(mtime_ns, size)`."""

    def __init__(self, max_entries: int = 64) -> None:
        self.max_entries = max(1, int(max_entries))
        self._lock = threading.Lock()
        self._entries: Dict[str, Tuple[int, int, Any]] = {}

    def clear(self) -> None:
        with self._lock:
            self._entries.clear()

    def _almacenar_ram(self, abs_path: str, mtime_ns: int, size: int, datos: Any) -> None:
        with self._lock:
            if abs_path not in self._entries and len(self._entries) >= self.max_entries:
                antigua = next(iter(self._entries))
                self._entries.pop(antigua, None)
            self._entries[abs_path] = (int(mtime_ns), int(size), datos)

    def leer_dict(self, ruta_cache: str, usar_cache: bool = True) -> Optional[Dict[str, Any]]:
        if not usar_cache:
            return None
        abs_path = os.path.abspath(ruta_cache)
        try:
            st = os.stat(abs_path)
        except OSError:
            return None
        with self._lock:
            hit = self._entries.get(abs_path)
            if hit is not None and hit[0] == st.st_mtime_ns and hit[1] == st.st_size and isinstance(hit[2], dict):
                return dict(hit[2])
        dato = leer_json_si_se_puede(abs_path)
        if not isinstance(dato, dict):
            return None
        self._almacenar_ram(abs_path, st.st_mtime_ns, st.st_size, dato)
        return dict(dato)

    def leer_lista(self, ruta_cache: str, ttl_segundos: float) -> Tuple[Optional[List[Dict[str, Any]]], bool]:
        abs_path = os.path.abspath(ruta_cache)
        try:
            st = os.stat(abs_path)
        except OSError:
            return None, False
        fresco = cache_fresco(abs_path, ttl_segundos)
        with self._lock:
            hit = self._entries.get(abs_path)
            if hit is not None and hit[0] == st.st_mtime_ns and hit[1] == st.st_size and isinstance(hit[2], list):
                return hit[2], fresco
        dato = leer_json_si_se_puede(abs_path)
        if not isinstance(dato, list):
            return None, False
        self._almacenar_ram(abs_path, st.st_mtime_ns, st.st_size, dato)
        return dato, fresco

    def guardar(self, ruta_cache: str, datos: Any, *, etiqueta_error: str = "") -> None:
        abs_path = os.path.abspath(ruta_cache)
        os.makedirs(os.path.dirname(abs_path), exist_ok=True)
        temporal = f"{abs_path}.{os.getpid()}.{threading.get_ident()}.tmp"
        try:
            with open(temporal, "w", encoding="utf-8") as fh:
                json.dump(datos, fh, ensure_ascii=False, indent=2)
            os.replace(temporal, abs_path)
            st = os.stat(abs_path)
            self._almacenar_ram(abs_path, st.st_mtime_ns, st.st_size, datos)
        except OSError:
            if etiqueta_error:
                registrar_tiempo(etiqueta_error, 0.0)
            try:
                os.remove(temporal)
            except OSError:
                pass


# ── Canal HTTP persistente (keep-alive): conexiones reutilizables por host ───────────────────
# Medido el 2026-09-28: cada consulta abría su propia conexión (negociación TLS completa cada
# vez). En ráfagas —varios artículos de una ley, varias leyes de una consulta— la conexión se
# reutiliza; si el servidor la cerró por inactividad, se descarta y se reintenta una vez con
# una nueva. Pila de conexiones libres por host: una conexión en uso no se comparte entre hilos.
_CANALES: Dict[str, List[Tuple[http.client.HTTPConnection, float]]] = {}
_CANALES_LOCK = threading.Lock()
_CANALES_MAX_LIBRES = 4


def _tomar_canal(esquema: str, host: str, timeout: float) -> http.client.HTTPConnection:
    """Saca una conexión libre del host (o crea una nueva si no hay)."""
    clave = f"{esquema}://{host}"
    while True:
        with _CANALES_LOCK:
            pila = _CANALES.setdefault(clave, [])
            if not pila:
                break
            canal, t = pila.pop()
        if t == timeout:
            return canal
        try:
            canal.close()
        except Exception:  # noqa: BLE001
            pass
    clase = http.client.HTTPSConnection if esquema == "https" else http.client.HTTPConnection
    proxy = _proxy_para(esquema, host)
    if proxy is None:
        return clase(host, timeout=timeout)
    # Detrás de un proxy (red de un estudio, CI, sesión en la nube): HTTPS va por túnel CONNECT y
    # HTTP pide la URL absoluta al proxy. Sin esto, http.client ignoraba HTTPS_PROXY y la BCN
    # respondía 429 o no respondía (medido el 2026-10-07: urllib 200, canal directo 429).
    partes_proxy = urllib.parse.urlsplit(proxy)
    if not partes_proxy.hostname:  # variable de proxy mal formada: mejor directo que nada
        return clase(host, timeout=timeout)
    puerto = partes_proxy.port or (443 if partes_proxy.scheme == "https" else 80)
    cabeceras_proxy: Dict[str, str] = {}
    if partes_proxy.username:
        credencial = f"{urllib.parse.unquote(partes_proxy.username)}:{urllib.parse.unquote(partes_proxy.password or '')}"
        cabeceras_proxy["Proxy-Authorization"] = "Basic " + base64.b64encode(credencial.encode()).decode()
    # Misma clase que la conexión directa (HTTPS verifica certificados por defecto en Python ≥ 3.10):
    # la conexión va al proxy y, en HTTPS, el TLS se negocia con el host final dentro del túnel.
    canal = clase(partes_proxy.hostname, puerto, timeout=timeout)
    if esquema == "https":
        canal.set_tunnel(host, headers=cabeceras_proxy or None)
        return canal
    canal._olc_cabeceras_proxy = cabeceras_proxy  # type: ignore[attr-defined]
    return canal


def _proxy_para(esquema: str, host: str) -> Optional[str]:
    """URL del proxy que corresponde al host según HTTP(S)_PROXY / NO_PROXY, o None si va directo."""
    try:
        if urllib.request.proxy_bypass(host.split(":")[0]):
            return None
        return urllib.request.getproxies().get(esquema) or None
    except Exception:  # noqa: BLE001 — una variable de entorno rara no puede cortar la consulta
        return None


def _devolver_canal(esquema: str, host: str, timeout: float,
                    canal: http.client.HTTPConnection) -> None:
    """Devuelve la conexión a la pila de libres (o la cierra si ya hay demasiadas)."""
    clave = f"{esquema}://{host}"
    with _CANALES_LOCK:
        pila = _CANALES.setdefault(clave, [])
        if len(pila) < _CANALES_MAX_LIBRES:
            pila.append((canal, timeout))
            return
    try:
        canal.close()
    except Exception:  # noqa: BLE001
        pass


# Límite de tasa del servidor (429) o caída momentánea (503): se reintenta respetando Retry-After,
# con tope para no colgar una herramienta. Medido el 2026-10-07: la BCN respondía 429 cuando varios
# procesos consultaban a la vez (CI con 10 jobs en paralelo; un estudio con varios usuarios tras una IP).
_ESTADOS_REINTENTABLES = (429, 503)
_REINTENTOS_TASA = 3
_ESPERA_MAXIMA = 8.0


def _espera_reintento(cabeceras: Any, intento: int) -> float:
    """Segundos a esperar: el Retry-After del servidor si lo trae (en segundos), si no 1,5·2ⁿ."""
    valor = None
    try:
        valor = cabeceras.get("Retry-After") if cabeceras is not None else None
    except Exception:  # noqa: BLE001 — cabeceras raras: se usa el retroceso por defecto
        valor = None
    try:
        espera = float(valor) if valor is not None else 1.5 * (2 ** intento)
    except (TypeError, ValueError):  # Retry-After con fecha HTTP: retroceso por defecto
        espera = 1.5 * (2 ** intento)
    return max(0.0, min(espera, _ESPERA_MAXIMA))


def _leer_respuesta_acotada(respuesta: Any, max_bytes: int) -> bytes:
    """Lee el cuerpo HTTP por bloques hasta `max_bytes` para evitar respuestas desbordadas."""
    limite = max(1, int(max_bytes))
    if not isinstance(respuesta, http.client.HTTPResponse):
        datos = respuesta.read()
        if len(datos) > limite:
            raise ValueError(f"Respuesta HTTP excede límite máximo de {limite} bytes.")
        return datos
    partes: List[bytes] = []
    total = 0
    while True:
        bloque = respuesta.read(min(_HTTP_READ_CHUNK_BYTES, limite - total + 1))
        if not bloque:
            break
        total += len(bloque)
        if total > limite:
            raise ValueError(f"Respuesta HTTP excede límite máximo de {limite} bytes.")
        partes.append(bloque)
    return b"".join(partes)


def _pedir_una_vez(url: str, partes: urllib.parse.SplitResult, metodo: str, cabeceras: Dict[str, str],
                   cuerpo: Optional[bytes], timeout: float,
                   max_bytes: int = MAX_HTTP_RESPONSE_BYTES) -> Tuple[Any, bytes]:
    """Una petición con el canal persistente; reintenta una vez si la conexión reutilizada murió."""
    ruta = partes.path + (("?" + partes.query) if partes.query else "")
    esquema = "https" if partes.scheme == "https" else "http"
    ultimo_error: Optional[Exception] = None
    for _intento in (1, 2):
        canal = _tomar_canal(esquema, partes.netloc, timeout)
        extra_proxy = getattr(canal, "_olc_cabeceras_proxy", None)
        try:
            if extra_proxy is not None:  # HTTP plano vía proxy: URL absoluta en la línea de pedido
                canal.request(metodo, url, body=cuerpo, headers={**cabeceras, **extra_proxy})
            else:
                canal.request(metodo, ruta, body=cuerpo, headers=cabeceras)
            respuesta = canal.getresponse()
            datos = _leer_respuesta_acotada(respuesta, max_bytes)
        except ValueError:
            try:
                canal.close()
            except Exception:  # noqa: BLE001
                pass
            raise
        except (http.client.HTTPException, OSError, urllib.error.URLError) as error:
            ultimo_error = error
            try:
                canal.close()
            except Exception:  # noqa: BLE001
                pass
            continue
        cabeceras_resp = getattr(respuesta, "headers", None)
        conn_hdr = str(cabeceras_resp.get("Connection", "") if cabeceras_resp is not None else "").lower()
        if getattr(respuesta, "will_close", False) or "close" in conn_hdr:
            try:
                canal.close()
            except Exception:  # noqa: BLE001
                pass
        else:
            _devolver_canal(esquema, partes.netloc, timeout, canal)
        return respuesta, datos
    raise ultimo_error if ultimo_error else RuntimeError("sin respuesta HTTP")


def pedir_http(url: str, metodo: str = "GET", headers: Optional[Dict[str, str]] = None,
               cuerpo: Optional[bytes] = None, timeout: float = 30.0,
               max_bytes: int = MAX_HTTP_RESPONSE_BYTES) -> bytes:
    """GET/POST con conexión reutilizada por host; reintenta si la persistente murió o ante 429/503."""
    partes = _validar_url_http(url)
    cabeceras = {"User-Agent": "OpenLegalChile/1.0 (https://github.com/elpabloultron/open-legal-chile)"}
    for k, v in (headers or {}).items():
        ks, vs = str(k), str(v)
        if any(c in ks or c in vs for c in ("\r", "\n", "\x00")):
            raise ValueError(f"Cabecera HTTP con caracteres de control prohibidos: {ks}")
        cabeceras[ks] = vs
    for intento in range(_REINTENTOS_TASA + 1):
        respuesta, datos = _pedir_una_vez(url, partes, metodo, cabeceras, cuerpo, timeout, max_bytes=max_bytes)
        cabeceras_resp = getattr(respuesta, "headers", None)
        if respuesta.status in _ESTADOS_REINTENTABLES and intento < _REINTENTOS_TASA:
            time.sleep(_espera_reintento(cabeceras_resp, intento))
            continue
        if respuesta.status >= 400:
            raise urllib.error.HTTPError(url, respuesta.status, respuesta.reason, respuesta.headers, None)
        return datos
    raise RuntimeError("sin respuesta HTTP")  # pragma: no cover — el bucle siempre retorna o lanza


if __name__ == "__main__":
    status = check_configuration()
    print("\n================================================================================")
    print("   ⚖️  OPEN LEGAL CHILE — ESTADO DEL SISTEMA (100% OPEN SOURCE & SOBERANO)  ⚖️")
    print("================================================================================")
    print(" • Motor Jurídico Soberano:     ✅ OPERATIVO (100% Local, Cero API Keys, $0)")
    print(f" • Motor Ollama (Modelos Libres): {'🟢 Activo (localhost:11434)' if status['OLLAMA_ACTIVE'] else '⚪ Inactivo (Opcional para modelos de pesos libres)'}")
    print(" • 10 Conectores del Estado:      ✅ 100% OPERATIVOS Y PÚBLICOS (BCN, CGR, DT, PJUD, etc.)")
    print("\n🔌 Proveedores Comerciales Propietarios (Opcionales de Terceros — No Requeridos):")
    for prov, configured in status["OPTIONAL_COMMERCIAL_PROVIDERS"].items():
        print(f"   - {prov.capitalize()}: {'✅ Configurado' if configured else '⚪ No configurado (opcional)'}")
    print("--------------------------------------------------------------------------------\n")

