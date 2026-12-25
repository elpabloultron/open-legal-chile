"""Pruebas offline de MCP Apps interactivas (SEP-1865 ui:// y structuredContent) v2.0.0."""

from __future__ import annotations

import json
import pathlib
import re
import shutil
import subprocess

import pytest

import mcp_apps_engine
import mcp_server

RAIZ = pathlib.Path(__file__).resolve().parent.parent
APP_NAMES = ("graphify", "calculadoras", "expediente")
APP_URIS = (
    mcp_apps_engine.URI_GRAPHIFY,
    mcp_apps_engine.URI_CALCULADORAS,
    mcp_apps_engine.URI_EXPEDIENTE,
)
APP_TOOLS = ("app_abrir_grafo", "app_abrir_calculadoras", "app_abrir_expediente")


@pytest.mark.parametrize("nombre", APP_NAMES)
def test_bundles_html_existen_y_cumplen_restricciones_seguridad(nombre: str) -> None:
    ruta = RAIZ / "mcp_apps" / f"{nombre}.html"
    assert ruta.is_file(), f"Falta HTML compilado de MCP App: {ruta}"
    crudo = ruta.read_bytes()
    assert 10_000 < len(crudo) <= mcp_apps_engine.MAX_BYTES_HTML
    texto = crudo.decode("utf-8")
    assert "Compuerta de Revisión Jurídica" in texto
    assert ".innerHTML" not in texto
    assert "callServerTool" in texto


def test_recursos_ui_disponibles_y_legibles() -> None:
    recursos = mcp_server._recursos_disponibles()
    assert len(recursos) == 6
    uris = {r["uri"]: r for r in recursos}
    for uri in APP_URIS:
        assert uri in uris
        assert uris[uri]["mimeType"] == mcp_apps_engine.MIME_MCP_APP
        assert uris[uri]["_meta"]["ui"]["prefersBorder"] is False
        contenido = mcp_server._leer_recurso(uri)
        assert contenido is not None
        assert contenido["mimeType"] == mcp_apps_engine.MIME_MCP_APP
        assert "<!DOCTYPE html>" in contenido["text"] or "<html" in contenido["text"]


def test_herramientas_exponen_meta_ui_y_entrypoints() -> None:
    por_nombre = {t["name"]: t for t in mcp_server.TOOLS}
    assert len(por_nombre) == 114
    for nombre in APP_TOOLS:
        tool = por_nombre[nombre]
        meta = tool.get("_meta") or {}
        assert meta["ui"]["resourceUri"].startswith("ui://open-legal-chile/")
        entrypoints = meta["com.google.antigravity/ui"]["entrypoints"]
        tipos = {e["type"] for e in entrypoints}
        assert tipos == {"aux_pane", "global"}

    for vinculada in (
        "graphify_consulta_subgrafo",
        "calcular_plazo_procesal",
        "calcular_finiquito_laboral",
        "calcular_cuantias_legales",
        "caso_analizar",
        "vigilante_analizar_resolucion",
    ):
        assert por_nombre[vinculada]["_meta"]["ui"]["resourceUri"].startswith("ui://open-legal-chile/")


@pytest.mark.parametrize(
    ("tool_name", "expected_key"),
    [
        ("app_abrir_grafo", "comunidades"),
        ("app_abrir_calculadoras", "calculadoras"),
        ("app_abrir_expediente", "guia_inicial"),
    ],
)
def test_invocacion_herramientas_app_y_structured_content(tool_name: str, expected_key: str) -> None:
    resp = mcp_server.procesar_mensaje(
        {
            "jsonrpc": "2.0",
            "id": 42,
            "method": "tools/call",
            "params": {"name": tool_name, "arguments": {}},
        },
        mcp_server.TOOLS,
    )
    assert resp is not None and "result" in resp
    result = resp["result"]
    assert result.get("isError", False) is False
    sc = result.get("structuredContent")
    assert isinstance(sc, dict) and expected_key in sc
    texto_json = json.loads(result["content"][0]["text"])
    assert texto_json == sc


def test_tools_call_normal_incluye_structured_content() -> None:
    resp = mcp_server.procesar_mensaje(
        {
            "jsonrpc": "2.0",
            "id": 99,
            "method": "tools/call",
            "params": {"name": "rut_validar_chile", "arguments": {"rut": "99.999.999-9"}},
        },
        mcp_server.TOOLS,
    )
    assert resp is not None
    result = resp["result"]
    assert result.get("isError", False) is False
    assert isinstance(result.get("structuredContent"), dict)
    assert result["structuredContent"]["valido"] is True


def test_app_abrir_grafo_y_expediente_con_parametros() -> None:
    resp_g = mcp_server.procesar_mensaje(
        {
            "jsonrpc": "2.0",
            "id": 100,
            "method": "tools/call",
            "params": {"name": "app_abrir_grafo", "arguments": {"query": "simulacion", "max_hops": 1}},
        },
        mcp_server.TOOLS,
    )
    assert resp_g is not None
    sc_g = resp_g["result"]["structuredContent"]
    assert isinstance(sc_g, dict) and (sc_g.get("encontrado") is True or "nodo" in sc_g or "mensaje" in sc_g)

    resp_e = mcp_server.procesar_mensaje(
        {
            "jsonrpc": "2.0",
            "id": 101,
            "method": "tools/call",
            "params": {"name": "app_abrir_expediente", "arguments": {"entrada": "Despido Art. 161 CT sin carta"}},
        },
        mcp_server.TOOLS,
    )
    assert resp_e is not None
    sc_e = resp_e["result"]["structuredContent"]
    assert isinstance(sc_e, dict) and sc_e.get("materia", "").lower() == "laboral"


@pytest.mark.parametrize("nombre", APP_NAMES)
def test_scripts_mcp_apps_sin_errores_sintaxis_js(nombre: str) -> None:
    node = shutil.which("node")
    if not node:
        pytest.skip("Node.js no disponible para validar sintaxis JS")
    html = (RAIZ / "mcp_apps" / f"{nombre}.html").read_text(encoding="utf-8")
    m = re.search(r"<script>\s*(.*?)\s*</script>", html, re.S)
    assert m is not None, f"Falta bloque <script> en {nombre}.html"
    js_code = m.group(1).replace(r"<\/script>", "</script>")
    proc = subprocess.run(
        [node, "-e", "let s='';process.stdin.on('data',d=>s+=d);process.stdin.on('end',()=>new Function(s));"],
        input=js_code,
        text=True,
        encoding="utf-8",
        capture_output=True,
        check=False,
    )
    assert proc.returncode == 0, f"Error de sintaxis JS en {nombre}.html: {proc.stderr}"


def test_contrato_finiquito_y_cuantias_en_calculadoras() -> None:
    fin = mcp_server.procesar_mensaje(
        {
            "jsonrpc": "2.0",
            "id": 201,
            "method": "tools/call",
            "params": {
                "name": "calcular_finiquito_laboral",
                "arguments": {
                    "fecha_ingreso": "2022-03-01",
                    "fecha_termino": "2026-11-27",
                    "remuneracion_mensual_clp": 1500000,
                    "causal": "161",
                    "aporte_empleador_afc_clp": 500000,
                    "uf_valor": 38500,
                },
            },
        },
        mcp_server.TOOLS,
    )
    assert fin is not None
    sc_fin = fin["result"]["structuredContent"]
    assert "base_indemnizatoria_clp" in sc_fin["base_calculo"]
    assert "total_liquido_estimado_clp" in sc_fin["finiquito_base"]
    assert "recargo_art_168_clp" in sc_fin["escenario_demanda_judicial"]
    assert "total_demanda_estimado_clp" in sc_fin["escenario_demanda_judicial"]
    assert "fecha_vencimiento" in sc_fin["caducidad_art_168_ct"]
    assert "alertas_juridicas" in sc_fin

    html_calc = (RAIZ / "mcp_apps" / "calculadoras.html").read_text(encoding="utf-8")
    for clave_correcta in (
        "base_indemnizatoria_clp",
        "total_liquido_estimado_clp",
        "recargo_art_168_clp",
        "total_demanda_estimado_clp",
        "alertas_juridicas",
        "multa_rango_legal_clp",
        "uf_ultimo_disponible",
        'data-theme="dark"',
    ):
        assert clave_correcta in html_calc
    for clave_erronea in (
        "base_indemnizacion_clp",
        "total_finiquito_base_clp",
        "recargo_legal_art_168_clp",
        "total_estimado_demanda_clp",
        "fecha_limite_demanda",
    ):
        assert clave_erronea not in html_calc

    for args, expected in [
        ({"tipo": "alimentos_utm", "imm_clp": 510636, "utm_valor": 67294}, "pension_minima"),
        (
            {
                "tipo": "dias_multa_natural",
                "grado_pena": "presidio_menor_minimo",
                "ingreso_diario_liquido_clp": 50000,
                "utm_valor": 67294,
            },
            "multa_rango_clp",
        ),
        (
            {
                "tipo": "dias_multa_persona_juridica",
                "dias_multa": 20,
                "valor_dia_utm": 10,
                "utm_valor": 67294,
            },
            "multa_rango_legal_clp",
        ),
    ]:
        resp = mcp_server.procesar_mensaje(
            {"jsonrpc": "2.0", "id": 202, "method": "tools/call", "params": {"name": "calcular_cuantias_legales", "arguments": args}},
            mcp_server.TOOLS,
        )
        assert resp is not None
        assert expected in resp["result"]["structuredContent"]


def test_contrato_graphify_mapa_vecinos_y_gnn() -> None:
    resp = mcp_server.procesar_mensaje(
        {
            "jsonrpc": "2.0",
            "id": 203,
            "method": "tools/call",
            "params": {"name": "graphify_consulta_subgrafo", "arguments": {"query": "Art. 225 CC", "max_hops": 1}},
        },
        mcp_server.TOOLS,
    )
    assert resp is not None
    sc = resp["result"]["structuredContent"]
    vecinos = sc.get("ppr_vecinos_clave")
    assert isinstance(vecinos, list) and len(vecinos) > 0
    for item in vecinos:
        assert {"id", "label", "tipo", "ppr_score"}.issubset(item.keys())

    html_grafo = (RAIZ / "mcp_apps" / "graphify.html").read_text(encoding="utf-8")
    for marcador in ("gnn_predecir_enlaces", "estadisticas_conexiones", 'data-theme="dark"'):
        assert marcador in html_grafo


def test_contrato_expediente_gnn_y_errores() -> None:
    resp = mcp_server.procesar_mensaje(
        {"jsonrpc": "2.0", "id": 204, "method": "tools/call", "params": {"name": "app_abrir_expediente", "arguments": {}}},
        mcp_server.TOOLS,
    )
    assert resp is not None
    sc = resp["result"]["structuredContent"]
    assert "gnn_auditar_brechas_escrito" in (sc.get("herramientas_disponibles") or [])

    html_exp = (RAIZ / "mcp_apps" / "expediente.html").read_text(encoding="utf-8")
    for marcador in ("gnn_auditar_brechas_escrito", "alerta_plazo_fatal", 'data-theme="dark"', "Error en la operación"):
        assert marcador in html_exp
