"""Pruebas offline de endurecimiento de seguridad, caché compartida y eficiencia Ponytail."""

from __future__ import annotations

import http.server
import pathlib
import socket
import threading
import time
import urllib.request
from typing import Any

import pytest

import case_graph
import case_workspace
import config
import exporters
import forensic_ocr
import grafo_vista
import mcp_http_server
from chat_engine import LegalChatEngine


def test_json_file_cache_dict_lista_eviccion_y_clear(tmp_path: pathlib.Path) -> None:
    cache = config.JsonFileCache(max_entries=2)
    r1 = str(tmp_path / "a.json")
    r2 = str(tmp_path / "b.json")
    r3 = str(tmp_path / "c.json")

    cache.guardar(r1, {"v": 1})
    assert cache.leer_dict(r1) == {"v": 1}
    assert cache.leer_dict(r1, usar_cache=False) is None

    cache.guardar(r2, [{"titulo": "uno"}])
    items, fresco = cache.leer_lista(r2, ttl_segundos=60)
    assert items == [{"titulo": "uno"}] and fresco is True

    # Desalojo al superar max_entries=2
    cache.guardar(r3, {"v": 3})
    assert len(cache._entries) == 2
    assert cache.leer_dict(r3) == {"v": 3}

    # TTL expirado sigue devolviendo datos pero fresco=False
    time.sleep(0.01)
    items_exp, fresco_exp = cache.leer_lista(r2, ttl_segundos=0.0)
    assert items_exp == [{"titulo": "uno"}] and fresco_exp is False

    cache.clear()
    assert len(cache._entries) == 0


def test_helpers_texto_y_clave_cache() -> None:
    c1 = config.clave_cache_json("cp", ["licitaciones", "salud"])
    c2 = config.clave_cache_json("cp", ["licitaciones", "salud"])
    c3 = config.clave_cache_json("cp", ["licitaciones", "educacion"])
    assert c1 == c2 and c1 != c3 and c1.startswith("cp_") and c1.endswith(".json")

    assert config.coincide_texto("Resolución Exenta Protección", "resolucion proteccion") is True
    assert config.coincide_texto("Resolución Exenta", "demanda") is False
    assert config.coincide_texto("Cualquier cosa", "   ") is True

    assert config.puntaje_busqueda_texto("Licencia médica por estrés", "licencia medica") == 3
    assert config.puntaje_busqueda_texto("Circular sobre pago de licencia", "licencia circular") == 2
    assert config.puntaje_busqueda_texto("Circular sobre pago", "circular inexistente") == 1
    assert config.puntaje_busqueda_texto("Dictamen tributario", "licencia medica") == 0


def test_nombre_archivo_seguro_y_ruta_dentro_de(tmp_path: pathlib.Path) -> None:
    assert config.nombre_archivo_seguro("../../etc/passwd") == "passwd"
    assert config.nombre_archivo_seguro("..\\windows\\system32\\cmd.exe") == "cmd.exe"
    assert config.nombre_archivo_seguro("..", defecto="respaldo") == "respaldo"
    assert config.nombre_archivo_seguro("", defecto="respaldo") == "respaldo"
    assert config.nombre_archivo_seguro("rol-c-123-2024") == "rol-c-123-2024"
    assert len(config.nombre_archivo_seguro("a" * 200)) == 120

    dentro = config.ruta_dentro_de(tmp_path, tmp_path / "sub" / "archivo.md")
    assert dentro.is_relative_to(tmp_path.resolve())
    with pytest.raises(ValueError, match="fuera del directorio"):
        config.ruta_dentro_de(tmp_path, tmp_path / ".." / "escape.md")


def test_json_para_html_escapa_cierre_script_y_separadores() -> None:
    serializado = config.json_para_html({"msg": "</script><script>alert(1)</script>\u2028\u2029"})
    assert "</script>" not in serializado
    assert "<\\/script>" in serializado
    assert "\\u2028" in serializado and "\\u2029" in serializado


def test_validar_url_publica_y_ssrf(monkeypatch: pytest.MonkeyPatch) -> None:
    for mala in (
        "file:///etc/passwd",
        "http://example.com/\r\nX-Test: 1",
        "http://localhost/doc.pdf",
        "http://intranet.local/doc.pdf",
        "http://metadata.internal/doc.pdf",
        "http://127.0.0.1/doc.pdf",
        "http://10.0.0.5/doc.pdf",
        "http://169.254.169.254/latest/meta-data/",
        "http://[::1]/doc.pdf",
    ):
        with pytest.raises(ValueError):
            config.validar_url_publica(mala)

    def _dns_privado(*_args: Any, **_kwargs: Any):
        return [(socket.AF_INET, socket.SOCK_STREAM, 6, "", ("192.168.1.10", 443))]

    monkeypatch.setattr(socket, "getaddrinfo", _dns_privado)
    with pytest.raises(ValueError, match="IP no pública"):
        config.validar_url_publica("https://evil.example/file.pdf")

    def _dns_publico(*_args: Any, **_kwargs: Any):
        return [(socket.AF_INET, socket.SOCK_STREAM, 6, "", ("93.184.216.34", 443))]

    monkeypatch.setattr(socket, "getaddrinfo", _dns_publico)
    assert config.validar_url_publica("https://example.org/file.pdf") == "https://example.org/file.pdf"


def test_pedir_http_crlf_max_bytes_y_connection_close() -> None:
    with pytest.raises(ValueError, match="caracteres de control"):
        config.pedir_http("http://127.0.0.1:1/x", headers={"X-Bad": "a\r\nb"})
    with pytest.raises(ValueError, match="Esquema"):
        config.pedir_http("file:///etc/passwd")
    with pytest.raises(ValueError, match="caracteres de control"):
        config.safe_urlopen("http://127.0.0.1:1/\r\nx")

    cuerpo = b"A" * 2048

    class _Handler(http.server.BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def log_message(self, format: str, *args: Any) -> None:  # noqa: A002
            return

        def do_GET(self) -> None:
            self.send_response(200)
            self.send_header("Content-Length", str(len(cuerpo)))
            self.send_header("Connection", "close")
            self.end_headers()
            self.wfile.write(cuerpo)

    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), _Handler)
    hilo = threading.Thread(target=srv.serve_forever, daemon=True)
    hilo.start()
    url = f"http://127.0.0.1:{srv.server_address[1]}/ok"
    try:
        # safe_urlopen sigue permitiendo loopback (Ollama y pruebas locales)
        with config.safe_urlopen(urllib.request.Request(url), timeout=3) as resp:
            assert len(resp.read()) == len(cuerpo)

        # pedir_http lee bien, respeta max_bytes y no encola conexiones con Connection: close
        config._CANALES.clear()
        datos = config.pedir_http(url, timeout=3, max_bytes=4096)
        assert datos == cuerpo
        clave = f"http://127.0.0.1:{srv.server_address[1]}"
        assert config._CANALES.get(clave, []) == []

        with pytest.raises(ValueError, match="límite máximo"):
            config.pedir_http(url, timeout=3, max_bytes=512)
    finally:
        srv.shutdown()
        srv.server_close()


def test_mcp_http_limites_timeout_y_headers_seguridad() -> None:
    assert mcp_http_server.OpenLegalMCPHTTPHandler.timeout == mcp_http_server.SOCKET_TIMEOUT_SECONDS

    rl = mcp_http_server._RateLimiter(max_rpm=5, max_tracked_ips=2)
    assert rl.permitir("1.1.1.1", ahora=100.0)[0] is True
    assert rl.permitir("2.2.2.2", ahora=100.0)[0] is True
    assert rl.permitir("3.3.3.3", ahora=100.0)[0] is True
    assert len(rl._ventanas) == 2 and "1.1.1.1" not in rl._ventanas

    # Podado por expiración
    assert rl.permitir("4.4.4.4", ahora=200.0)[0] is True
    assert list(rl._ventanas.keys()) == ["4.4.4.4"]

    store = mcp_http_server._SessionStore(ttl_seconds=3600, max_sessions=2)
    s1 = store.crear()
    s2 = store.crear()
    assert store.validar_y_refrescar(s1) is True  # s1 queda más reciente que s2
    s3 = store.crear()
    assert store.total_activas() == 2
    assert store.validar_y_refrescar(s1) is True
    assert store.validar_y_refrescar(s2) is False
    assert store.validar_y_refrescar(s3) is True

    srv = mcp_http_server.crear_servidor_http("127.0.0.1", 0, profile="router", auth_token="", max_rpm=100)
    hilo = threading.Thread(target=srv.serve_forever, daemon=True)
    hilo.start()
    base = f"http://127.0.0.1:{srv.server_address[1]}"
    try:
        with urllib.request.urlopen(f"{base}/health", timeout=5) as resp:
            hdrs = {k.lower(): v for k, v in resp.headers.items()}
            assert hdrs["x-content-type-options"] == "nosniff"
            assert hdrs["x-frame-options"] == "DENY"
            assert hdrs["referrer-policy"] == "no-referrer"
            assert "default-src 'none'" in hdrs["content-security-policy"]
    finally:
        srv.shutdown()
        srv.server_close()


def test_xss_escapado_en_case_graph_grafo_vista_y_exporters(
    tmp_path: pathlib.Path,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    payload = '</script><img src=x onerror="alert(1)">'

    engine = case_graph.CaseGraphEngine(tmp_path)
    salida_cg = tmp_path / "grafo_caso.html"
    engine._generar_html_interactivo(
        salida_cg,
        {"nodes": [{"id": "n1", "label": payload, "tipo": "caso"}], "links": []},
    )
    html_cg = salida_cg.read_text(encoding="utf-8")
    assert ".innerHTML" not in html_cg
    assert "textContent" in html_cg
    assert "</script><img" not in html_cg
    assert "<\\/script>" in html_cg

    import networkx as nx

    g = nx.DiGraph()
    g.add_node("a", label=payload, tipo=f"tipo{payload}")
    g.add_node("b", label="normal", tipo="norma")
    g.add_edge("a", "b", tipo="cita")
    salida_gv = str(tmp_path / "grafo_vista.html")
    grafo_vista._html_del_grafo(g, titulo=payload, nota="nota", salida=salida_gv)
    html_gv = pathlib.Path(salida_gv).read_text(encoding="utf-8")
    assert "</script><img" not in html_gv
    assert "<title>&lt;/script&gt;&lt;img" in html_gv
    assert '&lt;/script&gt;&lt;img src=x onerror=&quot;alert(1)&quot;&gt;<br><i>tipo&lt;/script&gt;' in html_gv

    monkeypatch.setattr(exporters, "EXPORTS_DIR", str(tmp_path))
    monkeypatch.setattr(exporters.LegalDocumentExporter, "export_brief_docx", lambda *a, **k: {"ok": False})
    res = exporters.LegalDocumentExporter.export_brief(
        titulo_principal=payload,
        tribunal="S.J.L. Civil",
        presuma_data={},
        comparecencia="Comparece parte.",
        hechos="Hecho.",
        derecho="Derecho.",
        peticiones="Pido.",
        filename_base="../../escape_test",
    )
    assert pathlib.Path(res["htmlPath"]).parent.resolve() == tmp_path.resolve()
    html_exp = pathlib.Path(res["htmlPath"]).read_text(encoding="utf-8")
    assert f"<title>{payload}" not in html_exp
    assert "&lt;/script&gt;" in html_exp


def test_case_workspace_sanitiza_traversal_y_ocr_bloquea_ssrf(tmp_path: pathlib.Path) -> None:
    archivo = tmp_path / "doc.txt"
    archivo.write_text("Artículo 1545 del Código Civil.", encoding="utf-8")
    base_casos = tmp_path / "casos"

    ws = case_workspace.crear_o_cargar_caso(
        entrada="Consulta de prueba",
        metadatos={"id_caso": "../../fuera"},
        directorio_base=base_casos,
    )
    assert ws.path.resolve().is_relative_to(base_casos.resolve())
    res = ws.agregar_documento(archivo, nombre_destino="../../malicioso.txt")
    assert pathlib.Path(res["documento_raw"]).resolve().is_relative_to(ws.raw_dir.resolve())
    assert pathlib.Path(res["documento_md"]).resolve().is_relative_to(ws.md_dir.resolve())

    destino_pdf = tmp_path / "ssrf.pdf"
    assert forensic_ocr.descargar_pdf_cacheado("http://127.0.0.1/secret.pdf", destino_pdf) is None
    assert not destino_pdf.exists()


@pytest.mark.parametrize(
    ("consulta", "esperado"),
    [
        ("Despido injustificado y Ley Karin", "21.643"),
        ("Incumplimiento de contrato y daño moral", "1556"),
        ("Funcionario a contrata y confianza legítima", "18.834"),
        ("Recurso de protección constitucional", "Auto Acordado CS"),
        ("Sancionatorio SMA y daño ambiental", "20.417"),
        ("Contrato PPA y transmisión eléctrica", "20.936"),
        ("Delito económico Ley 21595", "21.595"),
        ("Pensión de alimentos y familia", "14.908"),
        ("Marca INAPI y derechos ARCO de datos", "19.039"),
        ("Consulta jurídica abstracta sin materia", "Art. 1698"),
    ],
)
def test_soberano_local_paridad_tablas_declarativas(consulta: str, esperado: str) -> None:
    salida = LegalChatEngine.call_soberano_local(consulta)
    assert "Dictamen Jurídico" in salida
    assert esperado in salida
    assert "18.120" in salida


def test_soberano_local_incluye_live_context() -> None:
    salida = LegalChatEngine.call_soberano_local("tema general", live_context="Cita en vivo XYZ")
    assert "Cita en vivo XYZ" in salida
