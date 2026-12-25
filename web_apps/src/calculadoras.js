import {
  clearNode,
  createGateElement,
  el,
  formatClp,
  formatValue,
  mountMcpApp,
  renderAlertList,
  renderCitasCard,
  renderErrorCard,
  renderKVCard,
  withBusy,
} from "./common.js";

const GRADOS_21595 = [
  ["prision", "Prisión o multa/pena no privativa (1 a 10 días-multa)"],
  ["presidio_menor_minimo", "Presidio/reclusión menor grado mínimo (11 a 50)"],
  ["presidio_menor_medio", "Presidio/reclusión menor grado medio (51 a 100)"],
  ["presidio_menor_maximo", "Presidio/reclusión menor grado máximo (101 a 150)"],
  ["presidio_mayor_minimo", "Presidio/reclusión mayor grado mínimo (151 a 200)"],
  ["presidio_mayor_medio", "Presidio/reclusión mayor grado medio (201 a 250)"],
  ["presidio_mayor_maximo", "Presidio/reclusión mayor máximo a perpetuo (251 a 300)"],
];

mountMcpApp({
  appName: "open-legal-chile-calculadoras",
  initDom(root, api) {
    let activeTab = "plazos";
    const statusLine = el("div", {
      className: "status",
      textContent: "Seleccione una calculadora determinista (cálculo ejecutado en Python/BCN/SII).",
    });
    const tabsBar = el("div", { className: "row", style: "margin-bottom:10px;" });
    const formCard = el("div", { className: "card" });
    const resultBox = el("div");

    const TABS = [
      { id: "plazos", label: "Plazos Procesales" },
      { id: "finiquito", label: "Finiquito Laboral CT" },
      { id: "cuantias", label: "Cuantías y Alimentos UTM" },
      { id: "indicadores", label: "UF / UTM / Conversor SII" },
    ];

    api.onStandalone = () => {
      statusLine.className = "status error";
      statusLine.textContent =
        "Vista previa sin host MCP conectado. Ábrala desde Antigravity para ejecutar cálculos en vivo.";
    };

    function renderResult(data) {
      clearNode(resultBox);
      if (!data || typeof data !== "object" || data.__error) return;
      if (data.error) {
        resultBox.appendChild(renderErrorCard(data.error));
        return;
      }

      if (data.fecha_vencimiento) {
        resultBox.appendChild(
          renderKVCard("Resultado de Plazo Procesal", [
            ["Régimen aplicado", data.regimen],
            ["Fecha notificación", data.fecha_notificacion],
            ["Inicio cómputo", data.fecha_inicio_computo],
            ["Plazo efectivo", `${data.plazo_efectivo_dias ?? data.plazo_dias} días`],
            [
              "Fecha de vencimiento",
              `${data.fecha_vencimiento} (${data.dia_semana_vencimiento || ""})`,
            ],
            [
              "Estado",
              data.dias_corridos_restantes !== undefined
                ? `${data.estado} (${data.dias_corridos_restantes} días corridos restantes)`
                : data.estado,
            ],
            ["Días corridos totales", data.dias_corridos_totales],
            ["Feriados en ventana", data.feriados_en_ventana],
            ["Norma base", data.norma_base],
          ])
        );
        const notasCard = renderAlertList("Notas procesales", data.notas, "info");
        if (notasCard) resultBox.appendChild(notasCard);
      } else if (data.finiquito_base || data.escenario_demanda_judicial) {
        const ant = data.antiguedad || {};
        const bc = data.base_calculo || {};
        const fb = data.finiquito_base || {};
        const dem = data.escenario_demanda_judicial || {};
        const cad = data.caducidad_art_168_ct || {};
        const topeTxt = bc.tope_90_uf_aplicado ? " (tope 90 UF aplicado)" : "";

        resultBox.appendChild(
          renderKVCard("Liquidación Finiquito Base (Arts. 163 / 172 CT)", [
            ["Causal invocada", data.causal],
            [
              "Antigüedad",
              ant.anios_completos !== undefined
                ? `${ant.anios_completos} años, ${ant.meses_fraccion} m, ${ant.dias_fraccion} d (${ant.anios_indemnizables} indemnizables)`
                : undefined,
            ],
            [
              "Base indemnizatoria Art. 172 CT",
              bc.base_indemnizatoria_clp !== undefined
                ? `${formatClp(bc.base_indemnizatoria_clp)}${topeTxt}`
                : undefined,
            ],
            [
              "UF de referencia",
              bc.uf_valor
                ? `${formatValue(bc.uf_valor)} CLP (${bc.fecha_referencia_uf || ""})`
                : "Sin UF SII",
            ],
            ["Aviso previo sustitutivo", formatClp(fb.indemnizacion_sustitutiva_aviso_previo_clp)],
            ["Indemnización años de servicio", formatClp(fb.indemnizacion_anios_servicio_clp)],
            [
              "Feriado proporcional",
              `${formatClp(fb.feriado_proporcional_clp)} (${bc.dias_corridos_feriado ?? 0} días corridos)`,
            ],
            ["Descuento aporte empleador AFC", formatClp(fb.descuento_afc_empleador_clp)],
            [
              "Total líquido finiquito base",
              `${formatClp(fb.total_liquido_estimado_clp)}${fb.total_uf ? ` (${formatValue(fb.total_uf)} UF)` : ""}`,
            ],
          ])
        );

        const demPairs = [
          [
            `Recargo legal Art. 168 CT (${dem.recargo_art_168_porcentaje ?? 0} %)`,
            formatClp(dem.recargo_art_168_clp),
          ],
          ["Restitución descuento AFC", formatClp(dem.restitucion_afc_clp)],
        ];
        if (dem.estimacion_ley_bustos_clp > 0) {
          demPairs.push([
            "Estimación Ley Bustos (Art. 162 CT)",
            formatClp(dem.estimacion_ley_bustos_clp),
          ]);
        }
        demPairs.push(
          [
            "Total estimado demanda judicial",
            `${formatClp(dem.total_demanda_estimado_clp)}${dem.total_demanda_uf ? ` (${formatValue(dem.total_demanda_uf)} UF)` : ""}`,
          ],
          ["Diferencia sobre finiquito base", formatClp(dem.diferencia_sobre_finiquito_clp)],
          [
            "Caducidad Art. 168 CT (60 días hábiles)",
            cad.fecha_vencimiento
              ? `${cad.fecha_vencimiento} (${cad.estado || ""}, ${cad.dias_corridos_restantes ?? 0} días corridos)`
              : undefined,
          ]
        );
        resultBox.appendChild(renderKVCard("Escenario Demanda Judicial", demPairs));

        const alertasCard = renderAlertList("Alertas jurídicas", data.alertas_juridicas, "warn");
        if (alertasCard) resultBox.appendChild(alertasCard);
      } else if (data.pension_minima || data.multa_rango_clp || data.multa_rango_legal_clp) {
        const pairs = [
          ["Tipo de cuantía", data.tipo],
          ["UTM utilizada", formatClp(data.utm_utilizada)],
        ];
        if (data.pension_minima) {
          pairs.push(["Número de hijos", data.numero_hijos]);
          pairs.push(["Regla mínimo alimentos", data.regla_minimo]);
          pairs.push(["Pensión mínima (CLP)", formatClp(data.pension_minima.clp)]);
          pairs.push(["Pensión mínima (UTM)", `${formatValue(data.pension_minima.utm)} UTM`]);
          if (data.tope_50_por_ciento_rentas) {
            pairs.push([
              "Tope 50 % rentas (CLP / UTM)",
              `${formatClp(data.tope_50_por_ciento_rentas.clp)} (${formatValue(data.tope_50_por_ciento_rentas.utm)} UTM)`,
            ]);
          }
        }
        if (data.descripcion_grado || data.grado_pena) {
          pairs.push(["Grado penal", data.descripcion_grado || data.grado_pena]);
        }
        if (data.rango_dias_multa) {
          pairs.push([
            "Rango días-multa",
            `${data.rango_dias_multa.min} a ${data.rango_dias_multa.max} días`,
          ]);
        }
        if (data.valor_dia_multa) {
          pairs.push([
            "Valor del día-multa",
            `${formatClp(data.valor_dia_multa.clp)} (${formatValue(data.valor_dia_multa.utm)} UTM)`,
          ]);
        }
        if (data.dias_multa_evaluados !== undefined && data.dias_multa_evaluados !== null) {
          pairs.push(["Días-multa evaluados", data.dias_multa_evaluados]);
        }
        if (data.multa_especifica_clp !== undefined) {
          pairs.push(["Multa específica (CLP)", formatClp(data.multa_especifica_clp)]);
        }
        if (data.multa_calculada_clp !== undefined) {
          pairs.push(["Multa calculada (CLP)", formatClp(data.multa_calculada_clp)]);
        }
        if (data.multa_rango_clp) {
          pairs.push(["Monto mínimo legal (CLP)", formatClp(data.multa_rango_clp.min)]);
          pairs.push(["Monto máximo legal (CLP)", formatClp(data.multa_rango_clp.max)]);
        }
        if (data.multa_rango_legal_clp) {
          pairs.push(["Piso legal Ley 20.393 (CLP)", formatClp(data.multa_rango_legal_clp.min)]);
          pairs.push(["Techo legal Ley 20.393 (CLP)", formatClp(data.multa_rango_legal_clp.max)]);
        }
        if (data.tope_especial_comiso_imposible_clp) {
          pairs.push([
            "Tope especial (30 % ventas / 2x ganancias)",
            formatClp(data.tope_especial_comiso_imposible_clp),
          ]);
        }
        resultBox.appendChild(renderKVCard("Cálculo de Cuantías Legales", pairs));
        if (data.nota_registro_deudores) {
          const notaRnd = renderAlertList(
            "Registro Nacional de Deudores de Alimentos",
            [data.nota_registro_deudores],
            "info"
          );
          if (notaRnd) resultBox.appendChild(notaRnd);
        }
      } else if (
        data.monto_destino !== undefined ||
        data.uf_fecha !== undefined ||
        data.uf_ultimo_disponible ||
        data.utm_mes
      ) {
        const pairs = [];
        if (data.monto_origen !== undefined) {
          pairs.push(["Origen", `${formatValue(data.monto_origen)} ${data.moneda_origen}`]);
        }
        if (data.monto_destino !== undefined) {
          pairs.push(["Resultado", `${formatValue(data.monto_destino)} ${data.moneda_destino}`]);
        }
        if (data.monto_clp_equivalente !== undefined) {
          pairs.push(["Equivalente CLP", formatClp(data.monto_clp_equivalente)]);
        }
        if (data.uf_utilizada !== undefined && data.uf_utilizada !== null) {
          pairs.push(["UF utilizada", `${formatValue(data.uf_utilizada)} CLP`]);
        }
        if (data.utm_utilizada !== undefined && data.utm_utilizada !== null) {
          pairs.push(["UTM utilizada", formatClp(data.utm_utilizada)]);
        }
        if (data.uf_fecha !== undefined && data.uf_fecha !== null) {
          pairs.push([`UF fecha (${data.fecha_consulta || ""})`, `${formatValue(data.uf_fecha)} CLP`]);
        }
        if (data.uf_ultimo_disponible) {
          pairs.push([
            "Última UF publicada SII",
            `${formatValue(data.uf_ultimo_disponible.valor)} CLP (${data.uf_ultimo_disponible.fecha})`,
          ]);
        }
        if (data.utm_mes) {
          pairs.push([
            `UTM ${data.utm_mes.mes_nombre || ""}`,
            `${formatClp(data.utm_mes.utm)} (UTA: ${formatClp(data.utm_mes.uta)})`,
          ]);
        }
        if (data.fecha_valor || data.fecha_consulta) {
          pairs.push(["Fecha referencia", data.fecha_valor || data.fecha_consulta]);
        }
        resultBox.appendChild(renderKVCard("Indicadores SII / Conversión Monetaria", pairs));
      } else if (data.calculadoras) {
        resultBox.appendChild(
          renderKVCard("Estación de Calculadoras Listas", [
            ["Feriados del año cargados", data.total_feriados_anio],
            ["Calculadoras disponibles", (data.calculadoras || []).join(", ")],
          ])
        );
      }

      const citasCard = renderCitasCard(data.citas);
      if (citasCard) resultBox.appendChild(citasCard);
    }

    function renderForm() {
      clearNode(formCard);
      for (const btn of tabsBar.querySelectorAll("button.tab")) {
        btn.className = btn.dataset.tab === activeTab ? "tab active" : "tab";
      }

      if (activeTab === "plazos") {
        const fNotif = el("input", { type: "date", value: new Date().toISOString().slice(0, 10) });
        const fDias = el("input", { type: "number", value: "15", min: "0" });
        const fReg = el("select", {}, [
          el("option", { value: "judicial_cpc", textContent: "Judicial CPC (lun-sáb, Art. 66 CPC)" }),
          el("option", { value: "laboral", textContent: "Laboral (lun-sáb, Art. 168/435 CT)" }),
          el("option", { value: "administrativo", textContent: "Administrativo (lun-vie, Art. 25 Ley 19.880)" }),
          el("option", { value: "corridos", textContent: "Días corridos (Protección Art. 20 CPR)" }),
        ]);
        const fSusp = el("input", { type: "number", value: "0", min: "0" });
        formCard.appendChild(
          el("div", { className: "grid-2" }, [
            el("div", { className: "field" }, [el("label", { textContent: "Fecha notificación" }), fNotif]),
            el("div", { className: "field" }, [el("label", { textContent: "Días de plazo" }), fDias]),
            el("div", { className: "field" }, [el("label", { textContent: "Régimen legal" }), fReg]),
            el("div", { className: "field" }, [el("label", { textContent: "Días suspensión DT (si laboral)" }), fSusp]),
          ])
        );
        const btnCalc = el("button", { className: "primary", textContent: "Calcular Vencimiento Fatal" });
        btnCalc.addEventListener("click", () =>
          withBusy(btnCalc, statusLine, "Calculando plazo con feriados legales de Chile…", async () => {
            const res = await api.callTool("calcular_plazo_procesal", {
              fecha_notificacion: fNotif.value,
              plazo_dias: Number(fDias.value || 0),
              regimen: fReg.value,
              dias_suspension_dt: Number(fSusp.value || 0),
            });
            renderResult(res);
            statusLine.textContent = res.error ? `Error: ${res.error}` : "Cómputo completado.";
          })
        );
        formCard.appendChild(el("div", { className: "row", style: "margin-top:10px;" }, [btnCalc]));
      } else if (activeTab === "finiquito") {
        const fIng = el("input", { type: "date", value: "2022-03-01" });
        const fTer = el("input", { type: "date", value: new Date().toISOString().slice(0, 10) });
        const fRem = el("input", { type: "number", value: "1500000", min: "1" });
        const fCau = el("select", {}, [
          el("option", { value: "161", textContent: "Art. 161 (Necesidades de la empresa · +30 %)" }),
          el("option", { value: "159", textContent: "Art. 159 (Término plazo/obra · +50 %)" }),
          el("option", { value: "160", textContent: "Art. 160 (Causales disciplinarias · +80 %)" }),
          el("option", { value: "160_sin_motivo_plausible", textContent: "Art. 160 N.° 1/5/6 sin motivo plausible (+100 %)" }),
          el("option", { value: "171_autodespido", textContent: "Art. 171 (Despido indirecto / autodespido)" }),
          el("option", { value: "renuncia", textContent: "Renuncia voluntaria / mutuo acuerdo" }),
        ]);
        const fAfc = el("input", { type: "number", value: "0", min: "0" });
        const fFer = el("input", { type: "number", value: "", min: "0", step: "any", placeholder: "Auto (1,25 d/mes)" });
        const fBus = el("input", { type: "number", value: "0", min: "0" });
        const fUf = el("input", { type: "number", value: "", placeholder: "Automática SII (o manual)" });
        const fAvi = el("input", { type: "checkbox" });
        formCard.appendChild(
          el("div", { className: "grid-2" }, [
            el("div", { className: "field" }, [el("label", { textContent: "Fecha ingreso" }), fIng]),
            el("div", { className: "field" }, [el("label", { textContent: "Fecha término" }), fTer]),
            el("div", { className: "field" }, [el("label", { textContent: "Última remuneración Art. 172 (CLP)" }), fRem]),
            el("div", { className: "field" }, [el("label", { textContent: "Causal invocada" }), fCau]),
            el("div", { className: "field" }, [el("label", { textContent: "Aporte empleador AFC (CLP)" }), fAfc]),
            el("div", { className: "field" }, [el("label", { textContent: "Días hábiles feriado pendientes" }), fFer]),
            el("div", { className: "field" }, [el("label", { textContent: "Meses impagos Ley Bustos" }), fBus]),
            el("div", { className: "field" }, [el("label", { textContent: "UF manual (CLP, opcional)" }), fUf]),
          ])
        );
        const btnFin = el("button", { className: "primary", textContent: "Liquidar Finiquito y Demanda" });
        btnFin.addEventListener("click", () =>
          withBusy(btnFin, statusLine, "Calculando indemnizaciones Arts. 163/168/172 CT…", async () => {
            const args = {
              fecha_ingreso: fIng.value,
              fecha_termino: fTer.value,
              remuneracion_mensual_clp: Number(fRem.value || 0),
              causal: fCau.value,
              aviso_previo_dado: Boolean(fAvi.checked),
              aporte_empleador_afc_clp: Number(fAfc.value || 0),
              meses_cotizaciones_impagas_ley_bustos: Number(fBus.value || 0),
            };
            if (fFer.value.trim()) args.dias_feriado_pendientes = Number(fFer.value);
            if (fUf.value.trim()) args.uf_valor = Number(fUf.value);
            const res = await api.callTool("calcular_finiquito_laboral", args);
            renderResult(res);
            statusLine.textContent = res.error ? `Error: ${res.error}` : "Liquidación completada.";
          })
        );
        formCard.appendChild(
          el("div", { className: "row", style: "margin-top:10px; justify-content:space-between;" }, [
            el("label", { className: "row", style: "cursor:pointer;" }, [
              fAvi,
              el("span", { textContent: "Empleador otorgó aviso previo (30 días)" }),
            ]),
            btnFin,
          ])
        );
      } else if (activeTab === "cuantias") {
        const fTipo = el("select", {}, [
          el("option", { value: "alimentos_utm", textContent: "Pensión de alimentos UTM (Ley 14.908 / 21.389)" }),
          el("option", { value: "dias_multa_natural", textContent: "Días-multa persona natural (Ley 21.595)" }),
          el("option", { value: "dias_multa_persona_juridica", textContent: "Días-multa persona jurídica (Ley 20.393)" }),
        ]);
        const dynamicGrid = el("div", { className: "grid-2", style: "margin-top:10px;" });

        // Alimentos controls
        const fImm = el("input", { type: "number", value: "510636", min: "1" });
        const fHijos = el("input", { type: "number", value: "1", min: "1" });
        const fIngAlim = el("input", { type: "number", value: "1500000", min: "0" });

        // Natural person days-fine controls
        const fGrado = el(
          "select",
          {},
          GRADOS_21595.map(([val, lbl]) => el("option", { value: val, textContent: lbl }))
        );
        fGrado.value = "presidio_menor_minimo";
        const fIngDiario = el("input", { type: "number", value: "50000", min: "0" });
        const fDiasNat = el("input", { type: "number", value: "", min: "1", max: "300", placeholder: "Opcional (1–300)" });

        // Legal entity days-fine controls
        const fDiasPJ = el("input", { type: "number", value: "20", min: "2", max: "600" });
        const fValUtmPJ = el("input", { type: "number", value: "10", min: "5", max: "5000", step: "any" });
        const fVentasPJ = el("input", { type: "number", value: "", min: "0", placeholder: "Opcional (comiso imposible)" });
        const fGanPJ = el("input", { type: "number", value: "", min: "0", placeholder: "Opcional (comiso imposible)" });

        const fUtm = el("input", { type: "number", value: "", placeholder: "Automática SII (o manual)" });

        function renderCuantiaFields() {
          clearNode(dynamicGrid);
          const modo = fTipo.value;
          if (modo === "alimentos_utm") {
            dynamicGrid.appendChild(el("div", { className: "field" }, [el("label", { textContent: "IMM vigente (CLP)" }), fImm]));
            dynamicGrid.appendChild(el("div", { className: "field" }, [el("label", { textContent: "Número de hijos" }), fHijos]));
            dynamicGrid.appendChild(el("div", { className: "field" }, [el("label", { textContent: "Ingreso líquido mensual alimentante (CLP)" }), fIngAlim]));
          } else if (modo === "dias_multa_natural") {
            dynamicGrid.appendChild(el("div", { className: "field" }, [el("label", { textContent: "Grado de la pena (Ley 21.595)" }), fGrado]));
            dynamicGrid.appendChild(el("div", { className: "field" }, [el("label", { textContent: "Ingreso diario líquido promedio (CLP)" }), fIngDiario]));
            dynamicGrid.appendChild(el("div", { className: "field" }, [el("label", { textContent: "Días-multa específicos (opcional)" }), fDiasNat]));
          } else {
            dynamicGrid.appendChild(el("div", { className: "field" }, [el("label", { textContent: "Días-multa a evaluar (2–400)" }), fDiasPJ]));
            dynamicGrid.appendChild(el("div", { className: "field" }, [el("label", { textContent: "Valor día-multa en UTM (5–5.000)" }), fValUtmPJ]));
            dynamicGrid.appendChild(el("div", { className: "field" }, [el("label", { textContent: "Ventas anuales línea negocio (CLP, opc.)" }), fVentasPJ]));
            dynamicGrid.appendChild(el("div", { className: "field" }, [el("label", { textContent: "Ganancias obtenidas (CLP, opc.)" }), fGanPJ]));
          }
          dynamicGrid.appendChild(el("div", { className: "field" }, [el("label", { textContent: "UTM manual (CLP, opcional)" }), fUtm]));
        }

        fTipo.addEventListener("change", renderCuantiaFields);
        renderCuantiaFields();

        const btnCua = el("button", { className: "primary", textContent: "Calcular Cuantía Legal" });
        btnCua.addEventListener("click", () =>
          withBusy(btnCua, statusLine, "Calculando cuantía legal…", async () => {
            const modo = fTipo.value;
            const args = { tipo: modo };
            if (modo === "alimentos_utm") {
              args.imm_clp = Number(fImm.value || 510636);
              args.numero_hijos = Number(fHijos.value || 1);
              args.ingreso_liquido_alimentante_clp = Number(fIngAlim.value || 0);
            } else if (modo === "dias_multa_natural") {
              args.grado_pena = fGrado.value;
              args.ingreso_diario_liquido_clp = Number(fIngDiario.value || 0);
              if (fDiasNat.value.trim()) args.dias_multa = Number(fDiasNat.value);
            } else {
              args.dias_multa = Number(fDiasPJ.value || 20);
              args.valor_dia_utm = Number(fValUtmPJ.value || 5);
              if (fVentasPJ.value.trim()) args.ventas_linea_clp = Number(fVentasPJ.value);
              if (fGanPJ.value.trim()) args.ganancias_clp = Number(fGanPJ.value);
            }
            if (fUtm.value.trim()) args.utm_valor = Number(fUtm.value);
            const res = await api.callTool("calcular_cuantias_legales", args);
            renderResult(res);
            statusLine.textContent = res.error ? `Error: ${res.error}` : "Cuantía calculada.";
          })
        );

        formCard.appendChild(el("div", { className: "field" }, [el("label", { textContent: "Tipo cuantía legal" }), fTipo]));
        formCard.appendChild(dynamicGrid);
        formCard.appendChild(el("div", { className: "row", style: "margin-top:10px;" }, [btnCua]));
      } else {
        const fMonto = el("input", { type: "number", value: "100", step: "any" });
        const fDesde = el("select", {}, [
          el("option", { value: "UF", textContent: "UF" }),
          el("option", { value: "UTM", textContent: "UTM" }),
          el("option", { value: "UTA", textContent: "UTA" }),
          el("option", { value: "CLP", textContent: "CLP" }),
        ]);
        const fHacia = el("select", {}, [
          el("option", { value: "CLP", textContent: "CLP" }),
          el("option", { value: "UF", textContent: "UF" }),
          el("option", { value: "UTM", textContent: "UTM" }),
          el("option", { value: "UTA", textContent: "UTA" }),
        ]);
        const fUf = el("input", { type: "number", value: "", placeholder: "Automática SII (o manual)" });
        const fUtm = el("input", { type: "number", value: "", placeholder: "Automática SII (o manual)" });
        formCard.appendChild(
          el("div", { className: "grid-2" }, [
            el("div", { className: "field" }, [el("label", { textContent: "Monto" }), fMonto]),
            el("div", { className: "field" }, [el("label", { textContent: "Desde" }), fDesde]),
            el("div", { className: "field" }, [el("label", { textContent: "Hacia" }), fHacia]),
            el("div", { className: "field" }, [el("label", { textContent: "UF manual (opcional)" }), fUf]),
            el("div", { className: "field" }, [el("label", { textContent: "UTM manual (opcional)" }), fUtm]),
          ])
        );
        const btnConv = el("button", { className: "primary", textContent: "Convertir vía Indicadores SII" });
        btnConv.addEventListener("click", () =>
          withBusy(btnConv, statusLine, "Consultando indicadores SII y convirtiendo…", async () => {
            const args = {
              accion: "convertir",
              monto: Number(fMonto.value || 0),
              desde: fDesde.value,
              hacia: fHacia.value,
            };
            if (fUf.value.trim()) args.uf_valor = Number(fUf.value);
            if (fUtm.value.trim()) args.utm_valor = Number(fUtm.value);
            const res = await api.callTool("indicadores_economicos_chile", args);
            renderResult(res);
            statusLine.textContent = res.error ? `Error: ${res.error}` : "Conversión completada.";
          })
        );
        const btnCons = el("button", { textContent: "Consultar UF / UTM Hoy (SII)" });
        btnCons.addEventListener("click", () =>
          withBusy(btnCons, statusLine, "Consultando UF y UTM vigentes en SII…", async () => {
            const res = await api.callTool("indicadores_economicos_chile", { accion: "consultar" });
            renderResult(res);
            statusLine.textContent = res.error ? `Error: ${res.error}` : "Indicadores SII actualizados.";
          })
        );
        formCard.appendChild(el("div", { className: "row", style: "margin-top:10px;" }, [btnConv, btnCons]));
      }
    }

    root.appendChild(
      el("div", { className: "app-header" }, [
        el("div", {}, [
          el("h1", { className: "app-title", textContent: "Calculadoras Forenses Deterministas · Chile" }),
          el("p", {
            className: "app-subtitle",
            textContent: "Cero aritmética LLM · Feriados oficiales, Arts. 66 CPC, 161-172 CT, Ley 21.595 y SII",
          }),
        ]),
        el("span", { className: "badge", textContent: "Determinista Python" }),
      ])
    );

    for (const t of TABS) {
      tabsBar.appendChild(
        el("button", {
          className: t.id === activeTab ? "tab active" : "tab",
          "data-tab": t.id,
          textContent: t.label,
          onClick: () => {
            activeTab = t.id;
            renderForm();
          },
        })
      );
    }

    root.appendChild(tabsBar);
    root.appendChild(formCard);
    root.appendChild(statusLine);
    root.appendChild(resultBox);
    root.appendChild(createGateElement());
    renderForm();

    api._handleIncoming = (data) => {
      if (data?.vista && TABS.some((t) => t.id === data.vista)) {
        activeTab = data.vista;
        renderForm();
      } else if (data?.fecha_vencimiento) {
        activeTab = "plazos";
        renderForm();
      } else if (data?.finiquito_base || data?.escenario_demanda_judicial) {
        activeTab = "finiquito";
        renderForm();
      } else if (data?.pension_minima || data?.multa_rango_clp || data?.multa_rango_legal_clp) {
        activeTab = "cuantias";
        renderForm();
      } else if (
        data?.monto_destino !== undefined ||
        data?.uf_fecha !== undefined ||
        data?.uf_ultimo_disponible ||
        data?.utm_mes
      ) {
        activeTab = "indicadores";
        renderForm();
      }
      renderResult(data);
    };
  },
  onToolResult(data) {
    if (this?._handleIncoming) this._handleIncoming(data);
  },
});
