import {
  clearNode,
  createGateElement,
  el,
  mountMcpApp,
  renderAlertList,
  renderCitasCard,
  renderErrorCard,
  renderKVCard,
  withBusy,
} from "./common.js";

const EJEMPLOS_MESA = [
  {
    label: "Ejemplo: Despido Art. 161 CT",
    proc: "laboral",
    texto: "Despido injustificado por necesidades de la empresa (Art. 161 CT) de trabajador contratado desde 2022-03-01, carta entregada el 2026-11-15 sin detalle de hechos, remuneración $ 1.500.000.",
  },
  {
    label: "Ejemplo: Auto de Prueba CPC",
    proc: "civil",
    texto: "Recíbase la causa a prueba por el término legal, fijándose como hechos sustanciales, pertinentes y controvertidos la efectividad del incumplimiento contractual y la cuantía de los perjuicios.",
  },
  {
    label: "Ejemplo: Demanda Art. 2314 CC",
    proc: "civil",
    texto: "Demanda civil en juicio ordinario de indemnización de perjuicios por responsabilidad extracontractual fundada en el artículo 2314 del Código Civil, reclamando daño emergente, lucro cesante y daño moral.",
  },
];

mountMcpApp({
  appName: "open-legal-chile-expediente",
  initDom(root, api) {
    const entradaInput = el("textarea", {
      placeholder:
        "Pegue aquí el relato del caso, ruta de carpeta de expediente, borrador de escrito o texto de un proveído OJV.",
    });
    const fechaNotifInput = el("input", { type: "date", value: new Date().toISOString().slice(0, 10) });
    const procSelect = el("select", {}, [
      el("option", { value: "civil", textContent: "Civil (CPC)" }),
      el("option", { value: "laboral", textContent: "Laboral (CT)" }),
      el("option", { value: "administrativo", textContent: "Administrativo (Ley 19.880)" }),
    ]);
    const statusLine = el("div", {
      className: "status",
      textContent: "Listo para clasificar causas, analizar proveídos OJV o auditar brechas con LegalGNN.",
    });
    const bodyBox = el("div");
    let lastData = null;

    const btnCausa = el("button", { className: "primary", textContent: "Analizar Causa (Mesa de Entrada)" });
    const btnProveido = el("button", { textContent: "Analizar Proveído OJV" });
    const btnBrechas = el("button", { textContent: "Auditar Brechas (LegalGNN)" });
    const btnChat = el("button", { textContent: "Enviar resumen al chat", style: "display:none;" });

    api.onCapabilitiesReady = (caps) => {
      if (caps.message) btnChat.style.display = "inline-block";
    };
    api.onStandalone = () => {
      statusLine.className = "status error";
      statusLine.textContent =
        "Vista previa sin host MCP conectado. Ábrala desde Antigravity para analizar expedientes en vivo.";
    };

    function requireEntrada() {
      const txt = entradaInput.value.trim();
      if (!txt) {
        statusLine.className = "status error";
        statusLine.textContent = "Ingrese primero el relato de la causa, texto del proveído o borrador.";
        entradaInput.focus();
        return null;
      }
      return txt;
    }

    function renderSuggestedSection(titulo, items, emptyText) {
      if (!Array.isArray(items) || items.length === 0) {
        return el("div", { className: "card" }, [
          el("h3", { textContent: titulo }),
          el("p", { style: "margin:0; color:var(--fg-2); font-size:12.5px;", textContent: emptyText }),
        ]);
      }
      const list = el("ul", { className: "list" });
      for (const item of items) {
        const pct =
          typeof item.probabilidad === "number" ? `${(item.probabilidad * 100).toFixed(1)} %` : null;
        list.appendChild(
          el("li", { className: "list-item row", style: "justify-content:space-between;" }, [
            el("div", {}, [
              el("strong", { textContent: item.label || item.id }),
              item.area ? el("span", { style: "margin-left:8px; font-size:12px; color:var(--fg-2);", textContent: `(${item.area})` }) : null,
            ]),
            el("div", { className: "row" }, [
              pct ? el("span", { className: "badge info", textContent: pct }) : null,
              el("span", { className: "badge", textContent: item.node_type || "nodo" }),
            ]),
          ])
        );
      }
      return el("div", { className: "card" }, [el("h3", { textContent: titulo }), list]);
    }

    function renderData(data) {
      if (!data || data.__error) return;
      lastData = data || {};
      clearNode(bodyBox);

      if (data.error) {
        bodyBox.appendChild(renderErrorCard(data.error));
        return;
      }

      if (data.tipo_tramite || data.cargas_procesales_y_plazos) {
        const sev = String(data.severidad || "MEDIA").toUpperCase();
        const badgeCls = sev.includes("CRÍT") ? "badge danger" : sev.includes("ALTA") ? "badge warn" : "badge";
        bodyBox.appendChild(
          el("div", { className: "card" }, [
            el("div", { className: "row", style: "justify-content:space-between;" }, [
              el("h3", { textContent: data.tipo_tramite || "Proveído analizado" }),
              el("div", { className: "row" }, [
                data.alerta_plazo_fatal ? el("span", { className: "badge danger", textContent: "PLAZO FATAL" }) : null,
                el("span", { className: badgeCls, textContent: sev }),
              ]),
            ]),
            el("p", { style: "margin:6px 0 0;", textContent: data.instruccion_abogado || "" }),
          ])
        );

        const plazos = data.cargas_procesales_y_plazos || [];
        if (plazos.length > 0) {
          const list = el("ul", { className: "list" });
          for (const p of plazos) {
            list.appendChild(
              el("li", { className: "list-item" }, [
                el("div", { className: "row", style: "justify-content:space-between;" }, [
                  el("strong", { textContent: p.accion || "Actuación" }),
                  el("span", {
                    className: p.fatal ? "badge danger" : "badge",
                    textContent: p.fatal ? `FATAL · ${p.dias_habiles} días hábiles` : `${p.dias_habiles} días`,
                  }),
                ]),
                el("div", {
                  style: "font-size:12px; color:var(--fg-2); margin-top:4px;",
                  textContent: [
                    p.articulo,
                    p.fecha_vencimiento ? `Vence: ${p.fecha_vencimiento} (${p.dia_semana_vencimiento || ""})` : "",
                    p.dias_corridos_restantes !== undefined ? `${p.dias_corridos_restantes} días corridos` : "",
                    p.estado || "",
                  ]
                    .filter(Boolean)
                    .join(" · "),
                }),
              ])
            );
          }
          bodyBox.appendChild(el("div", { className: "card" }, [el("h3", { textContent: "Plazos y Cargas Procesales" }), list]));
        }
        if (data.regla_computo) {
          const reglaCard = renderAlertList("Regla de cómputo aplicable", [data.regla_computo], "info");
          if (reglaCard) bodyBox.appendChild(reglaCard);
        }
        return;
      }

      if (data.normas_sugeridas || data.instituciones_sugeridas || data.jurisprudencia_sugerida) {
        const cob = data.cobertura_estructural || {};
        bodyBox.appendChild(
          renderKVCard("Auditoría de Brechas Normativas (LegalGNN)", [
            ["Modelo neuronal", data.backend || "legal_gnn_v1"],
            ["Anclas detectadas en el texto", cob.anclas_detectadas ?? (data.nodos_ancla || []).length],
            ["Normas sugeridas", cob.brechas_normativas_sugeridas ?? (data.normas_sugeridas || []).length],
            ["Instituciones sugeridas", cob.brechas_institucionales_sugeridas ?? (data.instituciones_sugeridas || []).length],
            ["Jurisprudencia sugerida", cob.jurisprudencia_sugerida ?? (data.jurisprudencia_sugerida || []).length],
          ])
        );
        if (Array.isArray(data.nodos_ancla) && data.nodos_ancla.length > 0) {
          bodyBox.appendChild(renderSuggestedSection("Nodos ancla detectados", data.nodos_ancla, ""));
        }
        bodyBox.appendChild(
          renderSuggestedSection(
            "Normas BCN sugeridas por brecha estructural",
            data.normas_sugeridas,
            "No se detectaron brechas normativas adicionales."
          )
        );
        bodyBox.appendChild(
          renderSuggestedSection(
            "Instituciones dogmáticas sugeridas",
            data.instituciones_sugeridas,
            "No se detectaron instituciones faltantes."
          )
        );
        bodyBox.appendChild(
          renderSuggestedSection(
            "Jurisprudencia relacionada sugerida",
            data.jurisprudencia_sugerida,
            "Sin sugerencias jurisprudenciales adicionales."
          )
        );
        if (data.nota_verificacion) {
          const nota = renderAlertList("Verificación normativa obligatoria", [data.nota_verificacion], "warn");
          if (nota) bodyBox.appendChild(nota);
        }
        return;
      }

      if (data.plan || data.materia || data.guia_inicial) {
        if (data.guia_inicial) {
          bodyBox.appendChild(
            renderKVCard("Mesa de Entrada Lista", [
              ["Estado", data.mensaje || "Ingrese texto o carpeta de expediente"],
              ["Herramientas clave", (data.herramientas_disponibles || []).join(", ")],
            ])
          );
          return;
        }
        const det = data.deteccion || {};
        bodyBox.appendChild(
          renderKVCard("Carátula Forense de Causa", [
            ["Materia", data.materia_etiqueta || data.materia],
            ["Fuero probable", data.fuero_probable],
            ["Roles/RIT detectados", det.roles],
            ["Fechas detectadas", det.fechas],
            ["RUT detectados", det.ruts],
            ["Instituciones jurídicas", data.instituciones],
          ])
        );

        const advCard = renderAlertList("Advertencias de Mesa de Entrada", data.advertencias, "warn");
        if (advCard) bodyBox.appendChild(advCard);

        const faltCard = renderAlertList("Antecedentes faltantes declarados", data.faltantes, "info");
        if (faltCard) bodyBox.appendChild(faltCard);

        const plan = data.plan || [];
        if (plan.length > 0) {
          const pl = el("ul", { className: "list" });
          for (const step of plan) {
            pl.appendChild(
              el("li", { className: "list-item" }, [
                el("div", { style: "font-weight:700;", textContent: step.herramienta || "Paso" }),
                el("div", { style: "font-size:12px; color:var(--fg-2);", textContent: step.por_que || "" }),
              ])
            );
          }
          bodyBox.appendChild(el("div", { className: "card" }, [el("h3", { textContent: "Plan de Trabajo Sugerido" }), pl]));
        }

        if (data.resumen) {
          bodyBox.appendChild(
            el("div", { className: "card" }, [
              el("h3", { textContent: "Resumen Ejecutivo de Mesa" }),
              el("pre", { className: "mono", textContent: String(data.resumen) }),
            ])
          );
        }

        const citasCard = renderCitasCard(data.citas_hf);
        if (citasCard) bodyBox.appendChild(citasCard);
      } else if (data.encontrado === false && data.mensaje) {
        const noUrg = renderAlertList(
          "Sin plazo fatal detectado",
          [data.mensaje],
          "info"
        );
        if (noUrg) bodyBox.appendChild(noUrg);
      }
    }

    btnCausa.addEventListener("click", () => {
      const txt = requireEntrada();
      if (!txt) return;
      withBusy(btnCausa, statusLine, "Clasificando materia y armando plan…", async () => {
        const res = await api.callTool("caso_analizar", { entrada: txt });
        renderData(res);
        statusLine.textContent = res.error ? `Error: ${res.error}` : "Análisis de causa listo.";
      });
    });

    btnProveido.addEventListener("click", () => {
      const txt = requireEntrada();
      if (!txt) return;
      withBusy(btnProveido, statusLine, "Analizando resolución judicial y plazos fatales…", async () => {
        const res = await api.callTool("vigilante_analizar_resolucion", {
          resolucion_texto: txt,
          procedimiento: procSelect.value,
          fecha_notificacion: fechaNotifInput.value,
        });
        renderData(res);
        statusLine.textContent = res.error ? `Error: ${res.error}` : "Análisis de proveído completado.";
      });
    });

    btnBrechas.addEventListener("click", () => {
      const txt = requireEntrada();
      if (!txt) return;
      withBusy(btnBrechas, statusLine, "Auditando brechas normativas con LegalGNN…", async () => {
        const res = await api.callTool("gnn_auditar_brechas_escrito", { texto: txt, top_k: 6 });
        renderData(res);
        statusLine.textContent = res.error ? `Error: ${res.error}` : "Auditoría LegalGNN completada.";
      });
    });

    btnChat.addEventListener("click", () =>
      withBusy(btnChat, statusLine, "Enviando resumen a la conversación…", async () => {
        if (!lastData) return;
        const resumen = lastData.resumen || lastData.instruccion_abogado || JSON.stringify(lastData).slice(0, 1200);
        await api.sendUserMessage(`Continúa a partir de este análisis del tablero:\n${resumen}`);
        statusLine.textContent = "Resumen enviado a la conversación.";
      })
    );

    const ejemploRow = el("div", { className: "row", style: "margin-bottom:8px;" }, [
      el("span", { style: "font-size:12px; color:var(--fg-2);", textContent: "Cargar ejemplo:" }),
      ...EJEMPLOS_MESA.map((ej) => {
        const b = el("button", { className: "chip", textContent: ej.label });
        b.addEventListener("click", () => {
          entradaInput.value = ej.texto;
          procSelect.value = ej.proc;
          statusLine.className = "status";
          statusLine.textContent = "Ejemplo cargado. Seleccione la acción a ejecutar.";
        });
        return b;
      }),
    ]);

    root.appendChild(
      el("div", { className: "app-header" }, [
        el("div", {}, [
          el("h1", { className: "app-title", textContent: "Tablero Forense de Causa y Proveídos OJV" }),
          el("p", {
            className: "app-subtitle",
            textContent: "Mesa de entrada chilena + cómputo Art. 66 CPC / Ley N.° 20.886 + auditoría LegalGNN",
          }),
        ]),
        el("span", { className: "badge", textContent: "OJV · Mesa" }),
      ])
    );

    root.appendChild(
      el("div", { className: "card" }, [
        el("div", { className: "field", style: "margin-bottom:8px;" }, [
          el("label", { textContent: "Relato, ruta de carpeta, borrador o texto del proveído judicial" }),
          entradaInput,
        ]),
        ejemploRow,
        el("div", { className: "grid-2", style: "margin-bottom:10px;" }, [
          el("div", { className: "field" }, [el("label", { textContent: "Procedimiento" }), procSelect]),
          el("div", { className: "field" }, [el("label", { textContent: "Fecha de notificación (si es proveído)" }), fechaNotifInput]),
        ]),
        el("div", { className: "row" }, [btnCausa, btnProveido, btnBrechas, btnChat]),
        statusLine,
      ])
    );

    root.appendChild(bodyBox);
    root.appendChild(createGateElement());
    api._renderData = renderData;
    api._entradaInput = entradaInput;
  },
  onToolInput(args) {
    if (!this._entradaInput) return;
    if (args?.entrada) this._entradaInput.value = String(args.entrada);
    else if (args?.resolucion_texto) this._entradaInput.value = String(args.resolucion_texto);
  },
  onToolResult(data) {
    if (this?._renderData) this._renderData(data);
  },
});
