import {
  clearNode,
  createGateElement,
  el,
  formatValue,
  mountMcpApp,
  renderAlertList,
  renderErrorCard,
  renderKVCard,
  svgEl,
  withBusy,
} from "./common.js";

const TIPO_COLOR = {
  articulo_legal: "#16a34a",
  norma: "#16a34a",
  cuerpo_legal: "#15803d",
  institucion: "#2563eb",
  jurisprudencia: "#d97706",
  sentencia_cs: "#d97706",
  jurisprudencia_tc: "#d97706",
  sentencia_ta: "#d97706",
  baremo: "#d97706",
  obra: "#7c3aed",
  documento: "#7c3aed",
  via_procesal: "#0891b2",
};

const EJEMPLOS_GRAFO = [
  "simulacion",
  "Art. 1545 Código Civil",
  "responsabilidad extracontractual",
  "despido Art. 161",
];

function summarizeTrend(t) {
  if (!t || typeof t !== "object") return t || "Consultar corpus CS/CA";
  const parts = [];
  if (t.tendencia) parts.push(String(t.tendencia));
  if (t.total_fallos_analizados !== undefined) parts.push(`${t.total_fallos_analizados} fallos`);
  if (t.distribucion_salas_tribunales && typeof t.distribucion_salas_tribunales === "object") {
    const salas = Object.entries(t.distribucion_salas_tribunales)
      .map(([k, v]) => `${k}: ${v}`)
      .join(", ");
    if (salas) parts.push(salas);
  }
  if (t.indice_vigencia_temporal !== undefined) {
    parts.push(`vigencia ${t.indice_vigencia_temporal}`);
  }
  return parts.join(" · ") || "Sin tendencia registrada";
}

mountMcpApp({
  appName: "open-legal-chile-graphify",
  initDom(root, api) {
    const queryInput = el("input", {
      type: "text",
      placeholder: "Ej.: simulacion, nulidad, responsabilidad extracontractual, Art. 1545 CC",
      value: "simulacion",
    });
    const hopsSelect = el("select", { style: "max-width: 110px;" }, [
      el("option", { value: "1", textContent: "1 salto" }),
      el("option", { value: "2", textContent: "2 saltos" }),
    ]);
    const statusLine = el("div", { className: "status", textContent: "Listo para consultar LegalGraphify." });
    const bodyBox = el("div");
    const detailBox = el("div");
    let currentData = null;

    const btnBuscar = el("button", { className: "primary", textContent: "Consultar Subgrafo" });
    const btnCom = el("button", { textContent: "Ver Comunidades" });
    const btnGnn = el("button", { textContent: "Predecir Enlaces (LegalGNN)" });
    const btnCtx = el("button", { textContent: "Adjuntar subgrafo al chat", style: "display:none;" });

    api.onCapabilitiesReady = (caps) => {
      if (caps.updateModelContext) btnCtx.style.display = "inline-block";
    };
    api.onStandalone = () => {
      statusLine.className = "status error";
      statusLine.textContent =
        "Vista previa sin host MCP conectado. Ábrala desde Antigravity para explorar el grafo en vivo.";
    };

    async function runQuery(customQuery, triggerBtn = btnBuscar) {
      const q = (customQuery !== undefined ? String(customQuery) : queryInput.value).trim();
      if (!q) {
        statusLine.className = "status error";
        statusLine.textContent = "Ingrese un concepto jurídico o artículo para consultar el subgrafo.";
        queryInput.focus();
        return;
      }
      queryInput.value = q;
      await withBusy(triggerBtn, statusLine, `Consultando subgrafo de «${q}»…`, async () => {
        const res = await api.callTool("graphify_consulta_subgrafo", {
          query: q,
          max_hops: Number(hopsSelect.value || 1),
        });
        renderData(res);
        statusLine.textContent = res.error ? `Error: ${res.error}` : "Subgrafo actualizado.";
      });
    }

    async function inspectNode(label, triggerBtn = null) {
      if (!label) return;
      await withBusy(triggerBtn, statusLine, `Consultando explicación dogmática de «${label}»…`, async () => {
        const info = await api.callTool("graphify_explicar_institucion", { query: label });
        if (!info?.encontrado && !info?.error) {
          const sg = await api.callTool("graphify_consulta_subgrafo", {
            query: String(label),
            max_hops: 1,
          });
          renderData(sg);
          statusLine.textContent = `Subgrafo cargado para: ${sg.label || label}.`;
          return;
        }
        renderDetail(info);
        statusLine.textContent = info.error
          ? `Error: ${info.error}`
          : `Ficha cargada: ${info.label || label}.`;
      });
    }

    async function runGnnPredict() {
      const q = queryInput.value.trim();
      if (!q) {
        statusLine.className = "status error";
        statusLine.textContent = "Ingrese un nodo o norma base para predecir enlaces con LegalGNN.";
        queryInput.focus();
        return;
      }
      await withBusy(btnGnn, statusLine, `Calculando enlaces neuronales LegalGNN para «${q}»…`, async () => {
        const res = await api.callTool("gnn_predecir_enlaces", {
          nodo_o_consulta: q,
          top_k: 8,
        });
        renderGnnDetail(res);
        statusLine.textContent = res.error
          ? `Error: ${res.error}`
          : `Predicciones LegalGNN generadas para «${res.nodo_origen?.label || q}».`;
      });
    }

    btnBuscar.addEventListener("click", () => runQuery(undefined, btnBuscar));
    btnCom.addEventListener("click", () =>
      withBusy(btnCom, statusLine, "Cargando comunidades del corpus…", async () => {
        const res = await api.callTool("graphify_resumen_comunidades", { top_n: 8 });
        renderData(res);
        statusLine.textContent = res.error ? `Error: ${res.error}` : "Resumen de comunidades cargado.";
      })
    );
    btnGnn.addEventListener("click", runGnnPredict);
    btnCtx.addEventListener("click", () =>
      withBusy(btnCtx, statusLine, "Adjuntando contexto al chat…", async () => {
        if (!currentData) return;
        const txt = currentData.subgrafo_resumen_yaml || JSON.stringify(currentData).slice(0, 2000);
        await api.attachContext(`Subgrafo LegalGraphify:\n${txt}`);
        statusLine.textContent = "Contexto adjuntado al próximo mensaje del chat.";
      })
    );
    queryInput.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        runQuery(undefined, btnBuscar);
      }
    });

    function renderDetail(info) {
      clearNode(detailBox);
      if (!info) return;
      if (info.error) {
        detailBox.appendChild(renderErrorCard(info.error));
        return;
      }
      if (!info.encontrado) {
        detailBox.appendChild(
          el("div", { className: "card" }, [
            el("p", { textContent: info.mensaje || "Sin ficha detallada para ese nodo." }),
          ])
        );
        return;
      }
      const conn = info.estadisticas_conexiones || {};
      const pairs = [
        ["Identificador", info.nodo_id],
        ["Tipo", info.tipo],
        ["Comunidad", info.comunidad],
        ["Tendencia jurisprudencial", summarizeTrend(info.tendencia_jurisprudencial)],
      ];
      if (conn.grado_total !== undefined) {
        pairs.push([
          "Conexiones en grafo",
          `${conn.grado_total} aristas (${conn.normas_positivas ?? 0} normas · ${conn.fallos_rector ?? 0} fallos · ${conn.conceptos_vecinos ?? 0} conceptos)`,
        ]);
      }
      const card = renderKVCard(`Ficha 360° · ${info.label || "Institución"}`, pairs);
      if (info.label) {
        const exploreBtn = el("button", {
          style: "margin-top:8px;",
          textContent: "Explorar subgrafo de este nodo",
        });
        exploreBtn.addEventListener("click", () => runQuery(info.label, exploreBtn));
        card.appendChild(exploreBtn);
      }
      detailBox.appendChild(card);

      if (info.explicacion_markdown) {
        detailBox.appendChild(
          el("div", { className: "card" }, [
            el("h3", { textContent: "Síntesis dogmática" }),
            el("pre", { className: "mono", textContent: String(info.explicacion_markdown).slice(0, 2600) }),
          ])
        );
      }
    }

    function renderGnnDetail(res) {
      clearNode(detailBox);
      if (!res || res.__error) return;
      if (res.error) {
        detailBox.appendChild(renderErrorCard(res.error));
        return;
      }
      const preds = Array.isArray(res.predicciones) ? res.predicciones : [];
      detailBox.appendChild(
        renderKVCard("Predicción Neuronal de Enlaces (LegalGNN)", [
          ["Modelo", res.backend || "legal_gnn_v1"],
          ["Nodo origen", res.nodo_origen?.label || res.consulta],
          ["Tipo de relación evaluada", res.relacion],
          ["Enlaces sugeridos", preds.length],
        ])
      );
      if (preds.length > 0) {
        const list = el("ul", { className: "list" });
        for (const p of preds) {
          const pct = typeof p.probabilidad === "number" ? `${(p.probabilidad * 100).toFixed(1)} %` : "—";
          const expBtn = el("button", { textContent: "Explorar subgrafo" });
          expBtn.addEventListener("click", () => runQuery(p.label || p.id, expBtn));
          list.appendChild(
            el("li", { className: "list-item row", style: "justify-content:space-between;" }, [
              el("div", { style: "flex:1; min-width:180px;" }, [
                el("strong", { textContent: p.label || p.id }),
                el("span", { className: "badge info", style: "margin-left:8px;", textContent: pct }),
                el("span", { className: "badge", style: "margin-left:6px;", textContent: p.node_type || "nodo" }),
              ]),
              expBtn,
            ])
          );
        }
        detailBox.appendChild(el("div", { className: "card" }, [el("h3", { textContent: "Vínculos estructurales probables" }), list]));
      }
      if (res.nota_verificacion) {
        const nota = renderAlertList("Verificación normativa obligatoria", [res.nota_verificacion], "info");
        if (nota) detailBox.appendChild(nota);
      }
    }

    function renderGraphSvg(centerLabel, vecinos) {
      const width = 680;
      const height = 280;
      const cx = width / 2;
      const cy = height / 2;
      const svg = svgEl("svg", {
        viewBox: `0 0 ${width} ${height}`,
        width: "100%",
        height: String(height),
        role: "img",
        "aria-label": `Subgrafo de ${centerLabel}`,
      });
      const shown = (vecinos || []).slice(0, 10);
      const radius = 104;
      shown.forEach((n, idx) => {
        const angle = (Math.PI * 2 * idx) / Math.max(1, shown.length) - Math.PI / 2;
        const nx = cx + Math.cos(angle) * radius * 1.65;
        const ny = cy + Math.sin(angle) * radius * 0.92;
        svg.appendChild(svgEl("line", { x1: cx, y1: cy, x2: nx, y2: ny, "stroke-width": "1.5" }));
        const fill = TIPO_COLOR[n.tipo] || "#64748b";
        const g = svgEl("g", { style: "cursor:pointer;" });
        g.addEventListener("click", () => inspectNode(n.label || n.id));
        g.appendChild(svgEl("circle", { cx: nx, cy: ny, r: "10", fill }));
        const text = svgEl("text", {
          x: nx,
          y: ny > cy ? ny + 21 : ny - 14,
          "text-anchor": "middle",
          "font-size": "11",
          fill: "currentColor",
        });
        text.textContent = String(n.label || n.id).slice(0, 26);
        g.appendChild(text);
        svg.appendChild(g);
      });
      svg.appendChild(svgEl("circle", { cx, cy, r: "16", fill: "var(--accent-solid, #15803d)" }));
      const rootTxt = svgEl("text", {
        x: cx,
        y: cy + 30,
        "text-anchor": "middle",
        "font-size": "12",
        "font-weight": "700",
        fill: "currentColor",
      });
      rootTxt.textContent = String(centerLabel || "Corpus").slice(0, 32);
      svg.appendChild(rootTxt);

      const legend = el("div", { className: "legend" }, [
        el("span", { className: "legend-item" }, [el("span", { className: "legend-dot", style: "background:#16a34a;" }), "Norma BCN"]),
        el("span", { className: "legend-item" }, [el("span", { className: "legend-dot", style: "background:#2563eb;" }), "Institución"]),
        el("span", { className: "legend-item" }, [el("span", { className: "legend-dot", style: "background:#d97706;" }), "Jurisprudencia"]),
        el("span", { className: "legend-item" }, [el("span", { className: "legend-dot", style: "background:#7c3aed;" }), "Doctrina"]),
        el("span", { className: "legend-item" }, [el("span", { className: "legend-dot", style: "background:#0891b2;" }), "Vía procesal"]),
      ]);

      return el("div", {}, [el("div", { className: "svg-box" }, [svg]), legend]);
    }

    function renderData(data) {
      if (!data || data.__error) return;
      currentData = data || {};
      clearNode(bodyBox);
      clearNode(detailBox);

      if (currentData.error) {
        bodyBox.appendChild(renderErrorCard(currentData.error));
        return;
      }

      if (Array.isArray(currentData.comunidades)) {
        const list = el("ul", { className: "list" });
        for (const com of currentData.comunidades.slice(0, 12)) {
          const reps = (com.representativos || []).slice(0, 4);
          const item = el("li", { className: "list-item" }, [
            el("div", { className: "row", style: "justify-content:space-between;" }, [
              el("strong", { textContent: `Comunidad #${com.comunidad} (${com.area_principal || "general"})` }),
              el("span", { className: "badge", textContent: `${formatValue(com.tamano || 0)} nodos` }),
            ]),
          ]);
          const btnRow = el("div", { className: "row", style: "margin-top:6px;" });
          for (const r of reps) {
            const repBtn = el("button", { className: "chip", textContent: String(r) });
            repBtn.addEventListener("click", () => runQuery(String(r), repBtn));
            btnRow.appendChild(repBtn);
          }
          item.appendChild(btnRow);
          list.appendChild(item);
        }
        bodyBox.appendChild(
          renderKVCard("Panorama del Corpus LegalGraphify", [
            ["Comunidades totales", currentData.comunidades_totales],
            ["Nodos indexados", currentData.nodos_totales],
          ])
        );
        bodyBox.appendChild(el("div", { className: "card" }, [el("h3", { textContent: "Comunidades estructurales" }), list]));
        return;
      }

      if (!currentData.encontrado) {
        bodyBox.appendChild(
          el("div", { className: "card" }, [
            el("p", { textContent: currentData.mensaje || "Ingrese un concepto o norma chilena para explorar el subgrafo." }),
          ])
        );
        return;
      }

      const info = currentData.subgrafo_info || {};
      const metricas = currentData.metricas_tokens || {};
      const hasAhorro = typeof metricas.porcentaje_ahorro === "number" && metricas.porcentaje_ahorro > 0;
      const ahorroTxt = hasAhorro
        ? `${formatValue(metricas.porcentaje_ahorro)} % (${metricas.factor_reduccion || ""})`
        : metricas.base_medicion || "No aplica";

      bodyBox.appendChild(
        renderKVCard(`Subgrafo: ${currentData.label || queryInput.value}`, [
          ["Capa / Tipo", [currentData.capa, currentData.tipo].filter(Boolean).join(" · ") || "grafo"],
          ["Nodos del subgrafo", info.total_nodos_subgrafo],
          ["Normas BCN conectadas", info.normas_conectadas],
          ["Fallos CS/CA conectados", info.fallos_conectados],
          ["Reducción de tokens", ahorroTxt],
        ])
      );

      const advCard = renderAlertList("Observaciones del motor", currentData.advertencias, "warn");
      if (advCard) bodyBox.appendChild(advCard);

      const vecinos = currentData.ppr_vecinos_clave || [];
      if (vecinos.length > 0) {
        bodyBox.appendChild(
          el("div", { className: "card" }, [
            el("h3", { textContent: "Mapa relacional (clic en un nodo para ver ficha dogmática)" }),
            renderGraphSvg(currentData.label, vecinos),
          ])
        );
        const list = el("ul", { className: "list" });
        for (const v of vecinos.slice(0, 12)) {
          const expBtn = el("button", { textContent: "Explicar 360°" });
          expBtn.addEventListener("click", () => inspectNode(v.label || v.id, expBtn));
          list.appendChild(
            el("li", { className: "list-item row", style: "justify-content:space-between;" }, [
              el("div", {}, [
                el("strong", { textContent: v.label || v.id }),
                el("span", { className: "badge", style: "margin-left:8px;", textContent: v.tipo || "nodo" }),
              ]),
              expBtn,
            ])
          );
        }
        bodyBox.appendChild(el("div", { className: "card" }, [el("h3", { textContent: "Vecinos relevantes (grafo y Personalized PageRank)" }), list]));
      }
      if (currentData.subgrafo_resumen_yaml) {
        bodyBox.appendChild(
          el("div", { className: "card" }, [
            el("h3", { textContent: "Ficha sintética" }),
            el("pre", { className: "mono", textContent: currentData.subgrafo_resumen_yaml }),
          ])
        );
      }
    }

    const ejemploRow = el("div", { className: "row", style: "margin-top:8px;" }, [
      el("span", { style: "font-size:12px; color:var(--fg-2);", textContent: "Consultas rápidas:" }),
      ...EJEMPLOS_GRAFO.map((ej) => {
        const b = el("button", { className: "chip", textContent: ej });
        b.addEventListener("click", () => runQuery(ej, b));
        return b;
      }),
    ]);

    root.appendChild(
      el("div", { className: "app-header" }, [
        el("div", {}, [
          el("h1", { className: "app-title", textContent: "LegalGraphify · Grafo Multiplex Chileno" }),
          el("p", {
            className: "app-subtitle",
            textContent: "Exploración dogmática, normas BCN, fallos y predicción neuronal LegalGNN",
          }),
        ]),
        el("span", { className: "badge", textContent: "MCP App ui://" }),
      ])
    );

    root.appendChild(
      el("div", { className: "card" }, [
        el("div", { className: "row" }, [
          queryInput,
          hopsSelect,
          btnBuscar,
          btnCom,
          btnGnn,
          btnCtx,
        ]),
        ejemploRow,
        statusLine,
      ])
    );

    root.appendChild(bodyBox);
    root.appendChild(detailBox);
    root.appendChild(createGateElement());

    api._renderData = renderData;
    api._queryInput = queryInput;
    api._hopsSelect = hopsSelect;
  },
  onToolInput(args) {
    if (args?.query && this._queryInput) {
      this._queryInput.value = String(args.query);
    }
    if (args?.max_hops && this._hopsSelect) {
      this._hopsSelect.value = String(args.max_hops);
    }
  },
  onToolResult(data) {
    if (this?._renderData) this._renderData(data);
  },
});
