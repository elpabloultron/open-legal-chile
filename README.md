# ⚖️ Open Legal Chile

<p align="center">
  <strong>Infraestructura Abierta de Inteligencia Jurídica, Servidor MCP y Conectores Oficiales para el Ordenamiento Jurídico de la República de Chile</strong>
</p>

<p align="center">
  <a href="https://elpabloultron.github.io/open-legal-chile/"><img src="https://img.shields.io/badge/Web_Oficial-GitHub_Pages-gold?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Sitio Web Oficial"/></a>
  <a href="https://huggingface.co/datasets/pablobenavidesj/doctrina-jurisprudencia-chile"><img src="https://img.shields.io/badge/Hugging_Face-Datasets_Hub-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black" alt="Hugging Face Dataset"/></a>
  <a href="https://github.com/elpabloultron/open-legal-chile/tree/main/doctrina"><img src="https://img.shields.io/badge/Corpus_MD-7.399_Obras_y_Artículos-0066FF?style=for-the-badge&logo=markdown&logoColor=white" alt="Biblioteca Doctrinal Markdown"/></a>
  <a href="https://pypi.org/project/openlegal-chile/"><img src="https://img.shields.io/pypi/v/openlegal-chile?style=for-the-badge&logo=pypi&logoColor=white&color=blue" alt="PyPI Version"/></a>
  <a href="https://github.com/elpabloultron/open-legal-chile/releases/tag/v2.1.1"><img src="https://img.shields.io/badge/Release-v2.1.1-blueviolet?style=for-the-badge&logo=github" alt="Release v2.1.1"/></a>
  <a href="https://github.com/elpabloultron/open-legal-chile/actions"><img src="https://img.shields.io/github/actions/workflow/status/elpabloultron/open-legal-chile/ci.yml?branch=main&style=for-the-badge&logo=github" alt="CI Status"/></a>
  <img src="https://img.shields.io/badge/Auditor%C3%ADa_360%C2%B0-Distinci%C3%B3n_M%C3%A1xima-success?style=for-the-badge&logo=security&logoColor=white" alt="Auditoría 360"/>
  <img src="https://img.shields.io/badge/Zero_Data_Leak-Passed-brightgreen?style=for-the-badge&logo=shield" alt="Zero Data Leak"/>
  <img src="https://img.shields.io/badge/Herramientas_MCP-114_Tools-8B5CF6?style=for-the-badge&logo=anthropic&logoColor=white" alt="MCP Compatible"/>
  <img src="https://img.shields.io/badge/Jurisdicci%C3%B3n-Chile_(Civil_Law)-0039A6?style=for-the-badge&logo=flag&logoColor=white" alt="Chile Flag"/>
  <img src="https://img.shields.io/badge/Tests-1.328%2F1.328_Passed-blue?style=for-the-badge&logo=pytest&logoColor=white" alt="Tests"/>
  <img src="https://img.shields.io/badge/License-Apache_2.0-22C55E?style=for-the-badge" alt="License"/>
</p>

<!-- mcp-name: io.github.elpabloultron/open-legal-chile -->

---

## 📑 Tabla de Contenidos
1. [🌟 Visión, Filosofía y Soberanía Jurídica](#-1-visión-filosofía-y-soberanía-jurídica)
2. [🏗️ Arquitectura del Ecosistema](#-2-arquitectura-del-ecosistema)
3. [⚡ Instalación y Puesta en Marcha](#-3-instalación-y-puesta-en-marcha)
4. [🔌 Catálogo Exhaustivo de Herramientas MCP (114 Herramientas)](#-4-catálogo-exhaustivo-de-herramientas-mcp-114-herramientas-oficiales)
5. [🏛️ Los 10 Conectores Oficiales del Estado de Chile](#-5-los-10-conectores-oficiales-del-estado-de-chile)
6. [📚 La Base Doctrinal Canónica y la Dimensión Procesal Forense](#-6-la-base-doctrinal-canónica-y-la-dimensión-procesal-forense)
7. [⚖️ Módulos Forenses y Pedagógicos de Especialidad](#-7-módulos-forenses-y-pedagógicos-de-especialidad)
8. [🧠 Catálogo de Skills y Subagentes (26 Especialidades)](#-8-catálogo-de-skills-y-subagentes-26-especialidades)
9. [💻 Guía Completa de la Consola CLI (`openlegal`)](#-9-guía-completa-de-la-consola-cli-openlegal)
10. [🛡️ Certificación de Auditoría Institucional 360° (AUDIT.md)](#-10-certificación-de-auditoría-institucional-360-auditmd)
11. [🧪 Pruebas Automatizadas y Verificación Continua](#-11-pruebas-automatizadas-y-verificación-continua)
12. [📜 Licencia, Ética Forense y Responsabilidad Profesional](#-12-licencia-ética-forense-y-responsabilidad-profesional)
13. [🌱 Cómo Contribuir](#-13-cómo-contribuir)

---

## 🌟 1. Visión, Filosofía y Soberanía Jurídica

**Open Legal Chile** es una infraestructura de software de código abierto diseñada para transformar la práctica legal, la docencia universitaria y la investigación forense en la República de Chile.

A diferencia de los modelos de inteligencia artificial genéricos y comerciales diseñados bajo la óptica del *Common Law* anglosajón, Open Legal Chile fue concebido **desde sus cimientos para el Sistema de Derecho Continental (*Civil Law*) chileno**:

### 🏛️ Principios Fundamentales del Sistema Jurídico Chileno
* **Primacía de la Ley Escrita:** La ley es una declaración de la voluntad soberana que, manifestada en la forma prescrita por la Constitución, manda, prohíbe o permite (*Art. 1 del Código Civil*). 
* **Efecto Relativo de las Sentencias:** Las sentencias judiciales no tienen fuerza obligatoria sino respecto de las causas en que actualmente se pronunciaren (*Art. 3 inc. 2 del Código Civil*). No rige el precedente vinculante anglosajón (*stare decisis*), pero la unificación jurisprudencial de la Corte Suprema y la doctrina administrativa de la Contraloría (CGR) y la Dirección del Trabajo (DT) fijan los criterios rectores del ordenamiento.
* **Prohibición Absoluta de Anglicismos y Figuras Foráneas:** Queda terminantemente vetada la extrapolación de conceptos ajenos a la tradición procesal chilena (*at-will employment, punitive damages, discovery, subpoena, grand jury, deposition, Title VII, FLSA*). Se emplea exclusivamente el léxico forense y sustantivo chileno (*necesidades de la empresa, finiquito con reserva de derechos, fuero laboral, tutela de derechos fundamentales, daño moral, daño emergente, lucro cesante, otrosí, reposición, apelación, casación en la forma y en el fondo, presuma OJV*).
* **Estándar Obligatorio de Citación Oficial:**
  * Ley o Código: `[BCN - Código Civil, Art. 1545]` o `[BCN - Ley N° 21.643 Ley Karin, Art. 2]`
  * Constitución: `[BCN - CPR, Art. 19 N° 1]`
  * Fallo Corte Suprema: `[CS - Rol N° 12.345-2023, Fecha: 15-11-2023]`
  * Dictamen DT: `[Dictamen DT N° 1234/15 de 2024]`
  * Dictamen CGR: `[Dictamen CGR N° E123456 (2024)]`
  * Circular SII: `[Circular SII N° 45 (2023)]`
  * Norma CMF: `[NCG CMF N° 461]`

### 🛡️ Soberanía Tecnológica y Secreto Profesional ($0 y Cero API Keys)
El ejercicio del Derecho exige reserva y confidencialidad absoluta:
1. **100% Gratuito y Libre:** No requiere licencias comerciales, tokens de pago ni tarjetas de crédito.
2. **Cero Fuga de Datos (Zero Data Leak):** El **Motor Soberano Local** y los modelos abiertos vía **Ollama** (`llama3.2`, `deepseek-r1`, `qwen2.5`) procesan causas, contratos y escritos judicialmente confidenciales de manera 100% local en tu propio computador, preservando el secreto profesional (*Art. 247 del Código Penal*) y la *Ley N° 19.628 sobre Protección de la Vida Privada*.
3. **Acceso Público a Fuentes del Estado:** Las conexiones con la BCN, CGR, DT, PJUD, CNE, CMF, SII, SMA y TDLC operan contra repositorios públicos abiertos del Estado de Chile sin necesidad de registro ni llaves de pago.

### 🎨 Diseño Legal (Legal Design)

Open Legal Chile adopta los principios del **Legal Design Manifesto** (Ducato, Haapio, Hagan, Palmirani, Passera y Rossi) y del trabajo del **Stanford Legal Design Lab** (Margaret Hagan): el derecho se escribe para quien tiene que usarlo, no para quien lo redacta. Los 25 principios y su traducción a reglas verificables de este repositorio están en [`docs/legal_design.md`](docs/legal_design.md); la lista corta para revisar una skill, una herramienta o un documento antes de publicarlo está en [`docs/legal_design_checklist.md`](docs/legal_design_checklist.md).

Dos ejemplos concretos de cómo se aplica acá:

* **Compuerta de revisión humana en las 26 skills.** Cada `SKILL.md` de `.agents/skills/` declara para quién escribe, cómo se ve su salida y su compuerta de revisión; ninguna promete un producto «listo para presentar». Se verifica corriendo `.venv/bin/python -m pytest tests/test_legal_design.py -q`.
* **Lenguaje claro, no declarado sino hecho.** La clínica traduce resoluciones a español llano: `clinica_juridica.py` convierte «téngase presente» en «el tribunal leyó su documento y lo dejó registrado en la carpeta del juicio». La misma regla —término técnico con su equivalencia simple entre paréntesis la primera vez— rige para todo texto que lee una persona.

---

## 🏗️ 2. Arquitectura del Ecosistema

La suite opera bajo el estándar internacional **Model Context Protocol (MCP)**, permitiendo a cualquier agente o entorno interactuar con la infraestructura jurídica chilena:

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                           CLIENTES Y AGENTES DE IA SOPORTADOS                           │
│                                                                                         │
│   Google Antigravity      Claude Code (CLI)      Claude Desktop      Cursor / VS Code   │
│   (Google AI Pro)         (Anthropic)            (Cowork)            (Codex / Roo Code) │
└────────────────────────────────────────┬────────────────────────────────────────────────┘
                                         │ JSON-RPC 2.0 (stdio)
┌────────────────────────────────────────▼────────────────────────────────────────────────┐
│                       SERVIDOR MAESTRO MCP (mcp_server.py)                              │
│                                                                                         │
│   • 114 Herramientas Forenses Registradas (Suite Edition · Perfil router)       │
│   • Motores Neuronales Locales (`neural_retriever.py` + `legal_gnn.py`, int8)   │
│   • Espacios de Casos Locales con LegalGraphify (case_workspace.py, case_graph.py)     │
│   • Motor Vectorial Híbrido Dense + BM25 con RRF (vector_engine.py)                     │
│   • Motor de Agentes Jurídicos Autónomos Soberanos (agents_runtime.py)                  │
│   • Generador Estandarizado de Recursos de Protección OJV (recurso_proteccion.py)       │
│   • Knowledge Graph Jurídico y Ahorro de Tokens (legal_graphify.py)                     │
│   • Telemetría Ética de Adopción y Auto-Actualización (stats_tracker.py, update_checker.py)│
│   • Motor de Estudio de Títulos Decenal CBR (cbr_titles.py)                              │
│   • Auditor de Mandatos Judiciales Art. 7 CPC (cbr_titles.py)                            │
│   • Deconstructor Estructural de Sentencias Art. 170 CPC (sentencias_parser.py)         │
│   • Validador Oficial de RUT y Directorio de Órganos Públicos (entes_publicos.py)       │
│   • Guías Oficiales de la Academia Judicial de Chile (academia_judicial_connector.py)   │
│   • Sincronizador de Biblioteca Online y Datasets Markdown (online_library_sync.py)     │
│   • Motor de Doctrina Canónica FTS5 BM25 (doctrina_connector.py)                        │
│   • Motor de Crítica Forense en 5 Dimensiones (critique.py)                             │
│   • Vigilante de Proveídos y Plazos Fatales OJV (docket_watcher.py)                     │
│   • Simulador Socrático de Examen de Grado (examen_grado.py)                            │
│   • Asistente Social de Clínica Jurídica y Lenguaje Claro (clinica_juridica.py)         │
│   • Módulo de Peritaje OCR y Compilador de Expedientes A4 (pdf_dossier_compiler.py)     │
│   • Modelador de Grafos de Vínculos y Probidad Pública (grafo_vinculos.py)              │
│   • Exportador Forense OJV Ley N° 20.886 (exporters.py)                                 │
└────────────────────────────────────────┬────────────────────────────────────────────────┘
                                         │ Consultas Locales y Red Oficial
┌────────────────────────────────────────▼────────────────────────────────────────────────┐
│                     CONECTORES OFICIALES Y DATOS ABIERTOS DE CHILE                      │
│                                                                                         │
│   [BCN Ley Chile XML]   [Contraloría CGR]   [Dirección del Trabajo DT]  [PJUD / Suprema]│
│   [Tribunal Const.]     [CNE Energía]       [Panel de Expertos]         [CMF Valores]   │
│   [SII / TTA Tribut.]   [SMA SNIFA Ambient] [TDLC Libre Competencia]    [ChileCompra]   │
│   [CPLT / InfoLobby]    [Diario Oficial]    [SUSESO Seg. Social]        [SERNAC / INAPI]│
└─────────────────────────────────────────────────────────────────────────────────────────┘
```

### 🧩 La Tríada Neuro-Simbólica Soberana: LegalOpenJev, LegalGraphify y LegalCanvas

Open Legal Chile implementa una arquitectura de **Doble Proceso (*Dual-Process Architecture*)** inspirada en la psicología cognitiva (Kahneman) y la ingeniería de software local-first:

1. **⚡ `LegalOpenJev` (Motor de Sistema 1 — Pensamiento Rápido):**
   - **Archivo:** `legal_open_jev.py`
   - **Latencia:** `< 5 ms` en CPU local, 100% offline, cero costo de tokens y confidencialidad inviolable (Art. 247 CP).
   - **Primitivas:**
     - `JevChoice`: Triage y enrutamiento inteligente que reduce el catálogo activo de 114 herramientas MCP a 3-5 pertinentes a la materia (perfil `OPENLEGAL_PROFILE=router`, ahorro >80 % de tokens de prompt por turno).
     - `JevNoul`: Compuertas binarias estrictas de validez formal: plazos fatales de caducidad laboral (Art. 168 CT: 60/90 días), prescripción civil (Arts. 2514-2515 CC), plazos constitucionales de protección (Art. 20 CPR: 30 días corridos), cómputo procesal de días hábiles judiciales (Art. 66 CPC), validación matemática de RUT Módulo 11 y facultades especiales de personería (Art. 7 inc. 2 CPC).
     - `JevScore`: Ponderación local ultrarrápida de relevancia temática.

2. **🧠 `LegalGraphify` (Motor de Grafo de Conocimiento Multiplex — Pensamiento Profundo):**
   - **Archivo:** `legal_graphify.py` + `jurimetria.py` + cuaderno reproducible [`docs/investigacion_jurimetrica_duckdb.ipynb`](docs/investigacion_jurimetrica_duckdb.ipynb)
   - **Topología:** Grafo ontológico multiplex depurado con **18.954 nodos y 57.246 aristas curadas** (`57,6 %` de instituciones enlazadas a normas positivas BCN tras poda de `2.363` nodos ruido TOC/OCR; **~51.260 nodos y ~214.500 aristas** en unión con el mapa del corpus en Hugging Face), resolución ontológica unificada (Baremo PJUD 17/17 sin duplicados), atenuación de súper-hubs editoriales, análisis jurimétrico PageRank + HITS y exportación reproducible (Apache Parquet, GraphML, CSV y BibTeX).
   - **Eficiencia Medida:** Reducción de contexto del 99,9% (mediana de 91 tokens por subgrafo sintético frente a 96.536 tokens de la obra doctrinal completa).
   - **Capacidades:** Extracción de subgrafos egocéntricos de radio 1, identificación de instituciones estructurales mediante PageRank (*God Nodes*), y trazado de caminos de deducción dogmática entre normas y fallos rectores de la Corte Suprema.

3. **🎨 `LegalCanvas` (Motor de Dashboards Visuales e Interfaz de Entrega):**
   - **Archivo:** `legal_canvas.py`
   - **Filosofía:** Dashboards interactivos y micro-UIs de alta densidad de información (Thariq Shihipar / Claude Code) en un **único archivo HTML autónomo**, con CSS y SVG embebidos y **cero dependencias externas** (sin CDNs, sin npm, 100% offline y confidencial).
   - **Componentes:** Carátula procesal, línea de tiempo SVG interactiva, semáforo de riesgo y caducidad, checklist probatorio con casillas de verificación, y cajón de citas oficiales con botón *Click-to-Copy* (`[BCN - ...]`, `[CS - ...]`, `[Doctrina - ...]`).

4. **🖥️ MCP Apps Interactivas (`ui://`), Streamable HTTP On-Premise y `ChileLegalBench v1.0` (`v2.0.0`):**
   - **MCP Apps (SEP-1865 + `structuredContent`):** Tres interfaces HTML autocontenidas (`ui://open-legal-chile/{graphify,calculadoras,expediente}.html`, `<= 600 KB` c/u) accesibles mediante `app_abrir_grafo`, `app_abrir_calculadoras` y `app_abrir_expediente` dentro de clientes compatibles (Antigravity, Claude Desktop) con llamadas locales `callServerTool`.
   - **Despliegue On-Premise (`/mcp` + Docker + `.mcpb`):** Servidor Streamable HTTP stdlib (`openlegal serve-http` / `openlegal-mcp-http`) con `Mcp-Session-Id`, SSE (`text/event-stream`), Bearer auth (`OPENLEGAL_AUTH_TOKEN`), allowlist de `Origin`, [`Dockerfile`](Dockerfile) / [`docker-compose.yml`](docker-compose.yml) (`docs/despliegue-on-premise.md`) y empaquetador `.mcpb` (`openlegal mcpb`).
   - **Benchmark Soberano (`ChileLegalBench v1.0`):** 105 casos deterministas reproducibles offline (`openlegal bench` / [`evals/chile_legal_bench.py`](evals/chile_legal_bench.py), [`docs/chile_legal_bench.md`](docs/chile_legal_bench.md)) con 100 % de acierto en vigencia normativa BCN, plazos CPC/CT/Ley 19.880, cuantías UF/UTM, validaciones CBR/RUT/mandato, triage CPU, grounding y bloqueo de *Common Law*.

5. **🧬 Redes Neuronales Jurídicas Locales (`v2.1.0` — `5,719 MB` NumPy puro, `allow_pickle=False`):**
   - **Bi-Encoder Contrastivo + Reranker Monotónico Chileno (`neural_retriever.py`):** entrenado con pérdida InfoNCE + *title-dropout* sobre `14 612` pares jurídicos chilenos y vocabulario legal específico (`data/modelos/chile_embed_v1.npz`, `2,740 MB`), elevando `Recall@1` en consultas no vistas de `81,45 %` (léxico) a **`93,63 %`** (`MRR = 0,9548`). Soporta override opcional GPU/ONNX.
   - **`LegalGNN` Link Predictor (`legal_gnn.py`):** red neuronal relacional sobre `31 600` nodos y `172 608` aristas sustantivas limpias de `LegalGraphify` (`data/modelos/legal_gnn_v1.npz`, `2,979 MB`, **ROC-AUC = `0,8660`** y **Hits@10 = `63,00 %`** vs. `0,6915` / `44,05 %` Adamic-Adar en split held-out 15 %). Expone `gnn_predecir_enlaces`, `gnn_auditar_brechas_escrito`, `sugerencias_gnn` en `consulta_maestra`, sección consultiva en `critique_documento` (modo `goldfish`) y `openlegal neural` ([`docs/modelos_neuronales.md`](docs/modelos_neuronales.md)).

---

## ⚡ 3. Instalación y Puesta en Marcha

> [!TIP]
> **¿Deseas instalar Open Legal Chile como Plugin en 1-Click o 1-Comando?**  
> Consulta la guía detallada en [**`PLUGINS.md`**](PLUGINS.md) para Antigravity, Claude Code, Codex, Hermes, OpenCode, Cursor, VS Code y el Registro Oficial MCP.

### Instalación en un comando

```bash
pip install openlegal-chile && openlegal instalar
```

`openlegal instalar` detecta tu harness en la carpeta (Claude Code, Cursor, VS Code, dsh, Codex,
Antigravity), escribe su configuración MCP **fusionando** con lo que ya tenías (con respaldo `.bak`) y
te deja el estado verificado con `openlegal doctor`. Para agentes, `openlegal instalar --json`
devuelve el mismo resumen en JSON, y desde el harness está la herramienta `suite_instalar`.

> Las otras vías —plugin nativo de Antigravity y Claude Code, marketplaces de Codex y OpenCode,
> Hermes Agent, autodetección de Cursor / VS Code y el Registro Oficial MCP— están en
> [**`PLUGINS.md`**](PLUGINS.md). El detalle por cliente —y cómo verificar que el harness ve las
> herramientas— está en [`docs/integracion-harness.md`](docs/integracion-harness.md).

El paquete **incluye el corpus doctrinal** (7.399 documentos chilenos en Markdown: 228 tratados canónicos, apuntes, materiales docentes y guías de la Academia Judicial, más 7.170 artículos de 11 revistas científicas chilenas) y **el grafo de
conocimiento ya construido**, así que `graphify_*` y `doctrina_search` funcionan sin clonar
nada más. El índice FTS5 de doctrina se construye solo en la primera búsqueda (unos segundos).
Si instalas solo los módulos (por ejemplo copiando archivos sueltos), el motor lo dirá en vez de
responder "no encontrado" a todo: esa fue la falla silenciosa de las versiones anteriores a la
1.5.4.

**Para leer documentos escaneados o fotografiados** (boletas, escrituras, expedientes) no hay nada
que instalar aparte: **el OCR viaja dentro del paquete** (RapidOCR). `pip install openlegal-chile`
deja el motor robusto listo, sin extras ni comandos adicionales. Tesseract queda como respaldo del
sistema operativo: sirve para escaneos limpios pero **falla con fotos torcidas o de baja
resolución** (en pruebas con dos boletas notariales fotografiadas: 0 caracteres con Tesseract a
cualquier rotación, 553 y 525 caracteres con RapidOCR). El extractor informa siempre qué motor usó
y, si una página no rinde texto, lo advierte en vez de reportar éxito. Para ver qué quedó instalado:

```bash
openlegal doctor
```

Además, `openlegal ocr <documento.pdf> [--contexto "expediente con plazo corriendo"]` recomienda
—con razonamiento chileno— cómo extraerlo: nativo si ya trae capa de texto; si está escaneado, el
motor y el DPI según el tipo (expediente, escritura notarial, sentencia antigua, documento
administrativo, tabla) y doble pasada cuando hay plazos en juego (art. 66 CPC). La misma
recomendación está en el MCP como `ocr_plan_documento`.


### ⚙️ Modos de Inferencia: Soberano vs. Modelos Externos
Open Legal Chile opera **por defecto en Modo Soberano** (100% gratuito y sin enviar datos al exterior):
* **Motor Soberano:** Se activa automáticamente sin necesidad de configurar claves.
* **Ollama Local (Opcional):** Si tienes Ollama corriendo en `localhost:11434`, la suite detecta y utiliza tus modelos locales de forma inmediata.
* **Proveedores Comerciales (Opcionales):** Si decides voluntariamente conectar APIs comerciales de pago, puedes configurar las variables en tu archivo `.env`:
  ```bash
  # Totalmente opcionales (el sistema funciona al 100% sin ellas)
  ANTHROPIC_API_KEY="sk-ant-..."  # pragma: allowlist secret
  GEMINI_API_KEY="AIzaSy..."  # pragma: allowlist secret
  DEEPSEEK_API_KEY="sk-..."  # pragma: allowlist secret
  OPENAI_API_KEY="sk-..."  # pragma: allowlist secret
  ```

### 🌐 El corpus publicado en Hugging Face

Todo el corpus vive en el dataset público
[`pablobenavidesj/doctrina-jurisprudencia-chile`](https://huggingface.co/datasets/pablobenavidesj/doctrina-jurisprudencia-chile),
en Markdown y con índices para agentes ([`llms.txt`](https://huggingface.co/datasets/pablobenavidesj/doctrina-jurisprudencia-chile/blob/main/llms.txt)):

| Colección | Qué trae | Cifra medida |
|---|---|---|
| Doctrina | tratados, apuntes y materiales docentes, texto íntegro | **228 obras** |
| Revistas de Derecho | RChD UC (1974-2026, 2 086 arts.), RDPUCV (1977-2024, 868 arts.), RDUACh (1990-2026, 1 011 arts.), REHJ PUCV (1976-2025, 950 arts.), RDUCN (1994-2026, 737 arts.), RChDP UDP (2003-2026, 494 arts.), RChDCP UCT (2010-2026, 316 arts.), RDA UChile (2002-2026, 229 arts.), RDUdeC (1933-2026, 226 arts.), RChDT UChile (2012-2026, 232 arts.) y DACC UdeC (2025-2026, 21 arts.), OJS/SciELO en Markdown | **7 170 artículos** |
| Guías AJ | Academia Judicial de Chile, texto íntegro | **24 guías** |
| Corte Suprema | ficha Markdown + enlace oficial (el texto íntegro exige sesión PJUD) | **70 536 fichas** |
| Líneas Jurisprudenciales CS | líneas doctrinales sistematizadas por sala y materia (`juris.pjud.cl`) | **457 líneas** |
| Compendio Salud / Isapres CS | sentencias de alzas GES, tabla de factores y cobertura (`Salud_CS`) | **311 sentencias** |
| Compendio de Extranjería CS | expulsiones, arraigo familiar y refugio (`Compendio_Extranjería`) | **162 sentencias** |
| Derechos Humanos PJUD | crímenes de lesa humanidad, estándares CIDH y reparaciones (`busddhh.pjud.cl`) | **418 sentencias** |
| Secretaría de Género PJUD | repositorio y concurso de sentencias con perspectiva de género (`secretariadegenero.pjud.cl`) | **188 sentencias** |
| Baremo de Daño Moral PJUD | cuantificación estadística en UF y CLP por parentesco e instancia (`baremo.pjud.cl`) | **17 categorías (2 137 fallos)** |
| Tribunal Constitucional | texto íntegro | **967 sentencias** |
| Ambientales (1TA/2TA/3TA) | 735 con texto íntegro · 151 fichas (las 111 de 1TA: su portal ya no sirve PDFs) | **886 sentencias** |
| Publicaciones ambientales | boletines y anuarios | **55** |

En total: **7 399 documentos de doctrina y revistas académicas** estructuradas en Markdown, **25 556 fichas dogmáticas densas** con ranking **Okapi BM25F** (ponderación IDF por campos y fallback morfológico de 4-gramas), y más de **73 900 registros jurisprudenciales y estadísticos oficiales del PJUD, TC y Tribunales Ambientales** para citación grounded sin alucinaciones.

#### 🗺️ El mapa de conocimiento del corpus

Sobre el dataset vive además un **mapa de conocimiento total** (`data/mapa/` en el propio dataset):
una fila por cada archivo —las 70 mil fichas de la Corte Suprema incluidas— con su ID canónico
(`cs:10641-2024`, `tc:2402`, `ta:3ta:r-21-2021`, `norma:cc:2314`, `norma:cpr:19:n3`…), sus metadatos
(rol, fecha, sala, recurso, ministros, autores, revista) y las normas y roles que cita su texto,
extraídos con una gramática determinista. Encima va la **capa conectora de LegalGraphify**: normas,
autores, revistas, ministros, salas, tribunales y recursos, con sus comunidades.

- **Se actualiza solo.** La Action diaria [`mapa-hf.yml`](.github/workflows/mapa-hf.yml) mira si el
  dataset cambió, reconstruye **solo lo nuevo** (delta por blob), valida, publica en HF y abre un PR
  que mueve [`mapa_corpus/puntero.json`](mapa_corpus/puntero.json) a la revisión nueva.
- **Se consulta siempre.** `consulta_maestra`, `huggingface_search_dataset` (con `rol`, `norma`,
  `coleccion` y `entidad`), `pjud_search_jurisprudencia`, `doctrina_search` y `graphify_*` resuelven
  primero contra el mapa: rol exacto, quién cita una norma, los fallos de un ministro o de una sala,
  y búsqueda de texto sin tildes. Cada resultado trae la URL **fijada** a la revisión de la fuente.
- **Sin red en la consulta.** El mapa se descarga verificado (sha256) en segundo plano a
  `~/.openlegal/mapa/`; `openlegal cache mapa` muestra su estado y `suite_instalar` lo deja listo.

Detalle del formato, la gramática de citas y la operación en [`docs/mapa.md`](docs/mapa.md).

Cada obra trae al final un bloque **«Véase también»** con sus conexiones medidas (grafo de citas,
normas compartidas y guías que la usan). La cita oficial es `[BCN - Código, Art. N]`, siempre con el
texto literal del artículo; el detalle del grafo está en [`docs/grafo.md`](docs/grafo.md) y la
medición del ahorro en [`docs/medicion_tokens.md`](docs/medicion_tokens.md).

---

## 🔌 4. Catálogo Exhaustivo de Herramientas MCP (114 Herramientas Oficiales)

El servidor MCP expone **114 herramientas oficiales** (con modo `OPENLEGAL_PROFILE=router` de 9 herramientas núcleo + descubrimiento dinámico `descubrir_herramientas` / `invocar_herramienta`, `structuredContent` JSON estructurado y 3 MCP Apps `ui://`) categorizadas funcionalmente:

### A. Legislación y Códigos de la República
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `bcn_get_codigo` | `codigo` *(str)*, `articulo` *(str, opc)* | Consulta artículos o estructura de los 9 Códigos fundamentales chilenos (Civil, Trabajo, Procedimiento Civil, Penal, Comercio, Tributario, Minería, Aguas, Procesal Penal), la Constitución Política y el Código Sanitario, en la BCN. |
| `bcn_get_ley` | `numero` *(int)*, `articulo` *(str, opc)* | Descarga y parsea el texto oficial de cualquier ley de la República (ej. Ley 21.643 Karin, Ley 21.561 40 Horas, Ley 20.886 OJV). Devuelve además el bloque `citas` con el corchete oficial y el **texto literal**. |
| `consulta_maestra` | `consulta` *(str)*, `limite` *(int, opc)* | **Primer paso de toda consulta jurídica (§2 quater).** En una sola llamada: corpus de Hugging Face + doctrina canónica + subgrafo + normas detectadas, con el **texto literal** y el corchete de cada fuente, y la lista `faltantes` de lo que no se pudo traer. |
| `cita_texto` | `referencia` *(str)* · `referencias` *(list, opcional)* | Devuelve el **texto literal** de una norma citada («Código Civil art. 1438», «Ley 21.643 art. 2») con su corchete oficial y su enlace de BCN. Con `referencias` verifica un lote en una sola llamada (una pasada de red por norma única; lo que falle queda en `faltantes`). Si la fuente no responde, lo declara `sin_fuente_verificable` en vez de inventar el tenor. |

### B. Jurisprudencia y Dictámenes Vinculantes
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `cgr_search_jurisprudencia` | `query` *(str)* | Busca dictámenes vinculantes en la jurisprudencia administrativa de la Contraloría General de la República. |
| `cgr_search_auditorias` | `query` *(str)* | Consulta el catálogo de más de 9.600 Informes Finales de Auditoría e investigaciones especiales de la CGR. |
| `dt_search_doctrina` | `query` *(str)* | Busca dictámenes y doctrina laboral vinculante de la Dirección del Trabajo (DT) con enlace al texto completo. |
| `pjud_search_jurisprudencia` | `query` *(str)*, `sala` *(str, opc)* | Busca en el corpus local cosechado: 70.523 sentencias de la Corte Suprema (últimos dos años), 966 del Tribunal Constitucional y los fallos rectores CS/TC — por carátula, materia, recurso, resultado y doctrina. |

### C. Regulación Sectorial e Instituciones Públicas
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `cne_get_centrales_y_proyectos` | `region` *(str, opc)* | Consulta centrales generadoras activas, capacidad instalada y proyectos energéticos en el SEA de la Comisión Nacional de Energía. |
| `panel_expertos_search` | `query` *(str)* | Busca dictámenes vinculantes e inapelables sobre discrepancias técnicas y tarifarias en el Panel de Expertos de la Ley Eléctrica. |
| `cmf_search_normativa` | `query` *(str)* | Consulta Normas de Carácter General (NCG) y circulares de la Comisión para el Mercado Financiero (CMF). |
| `sii_search_circulares` | `query` *(str)* | Consulta circulares oficiales e instrucciones del Director del Servicio de Impuestos Internos (SII). |
| `sma_search_sancionatorios` | `query` *(str)* | Consulta expedientes sancionatorios ambientales y Programas de Cumplimiento (PdC) en el SNIFA de la SMA. |
| `tdlc_search_jurisprudencia` | `query` *(str)* | Consulta sentencias y resoluciones del Tribunal de Defensa de la Libre Competencia (TDLC). |

### D. Doctrina Dogmática y Dimensión Procesal Forense
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `doctrina_search` | `query` *(str)*, `area` *(str, opc)*, `autor` *(str, opc)*, `limit` *(int)* | Búsqueda por relevancia semántica FTS5 y BM25 en tratados chilenos (Peñailillo, Ramos Pazos, Barros Bourie, Gamonal, Bermúdez, Cury, Maturana, Cea Egaña). |
| `doctrina_get_institucion` | `nombre` *(str)*, `area` *(str, opc)* | Recupera la ficha dogmática y forense completa: definición canónica, requisitos, operativa procesal forense, concordancias BCN y fallos rectores. |
| `doctrina_list_obras` | *(ninguno)* | Lista todos los manuales y tratados dogmáticos indexados con sus estadísticas de instituciones y tokens. |
| `doctrina_ingestar_documento` | `file_path` *(str)*, `area` *(str, opc)*, `tratadista` *(str, opc)*, `obra` *(str, opc)*, `actualizar_grafo` *(bool)* | Convierte documentos (PDF, DOCX, TXT, MD) a Markdown canónico token-optimizado (RAE/ASALE y BCN/CS) y sincroniza de inmediato el Knowledge Graph y SQLite FTS5. |

### E. Docencia y Examen de Grado
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `grado_interrogar` | `materia` *(str)*, `dificultad` *(str)* | Simula una interrogación socrática de examen de grado en Derecho Civil o Procesal, evaluando respuestas con pauta dogmática estricta. |
| `grado_generar_cedula` | `tema` *(str)* | Genera una cédula completa de examen de grado con casos prácticos, artículos legales vinculados, doctrina canónica y pauta de evaluación. |
| `grado_obtener_flashcards` | `area` *(str)*, `tipo` *(str)* | Genera fichas mnemotécnicas de definiciones sacramentales y plazos procesales fatales para estudio intensivo. |

### F. Vigilancia Procesal y Proveídos Judiciales
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `vigilante_analizar_resolucion` | `resolucion_texto` *(str)*, `procedimiento` *(str)* | Analiza proveídos judiciales de la OJV (*"traslado"*, *"autos para resolver"*, *"téngase por contestada"*), clasifica sus efectos y calcula plazos fatales en días hábiles (Art. 66 CPC). |
| `vigilante_radar_normativo` | `materia` *(str)*, `dias_atras` *(int)*, `consultar_diario_oficial` *(bool, opc)* | Monitorea novedades normativas del Diario Oficial, dictámenes de la Contraloría y circulares tributarias. |
| `vigilante_contrato_plazos` | `tipo_contrato` *(str)*, `fecha_vencimiento` *(str)*, `preaviso_dias` *(int)* | Calcula ventanas de preaviso, plazos de desahucio y cláusulas de tácita reconducción para contratos civiles y mercantiles. |

### G. Clínica Jurídica y Lenguaje Claro
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `clinica_lenguaje_claro` | `texto_resolucion` *(str)*, `destinatario` *(str)* | Traduce proveídos y sentencias técnicas a lenguaje ciudadano, empático y comprensible para personas en situación de vulnerabilidad. |
| `clinica_intake_social` | `materia` *(str)*, `datos_usuario` *(dict)* | Genera la ficha sociojurídica de ingreso para consultorios de asistencia judicial en materias de familia, precario y alimentos. |
| `clinica_auditar_borrador` | `borrador_texto` *(str)*, `tribunal` *(str)* | Audita formalmente el borrador de un escrito redactado por un pasante o alumno antes del visado del tutor (presuma, patrocinio y petitorio). |

### H. Transparencia, Probidad, Compras Públicas y Redes
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `infoprobidad_get_dip` | `query_or_url` *(str)* | Extrae y estructura las Declaraciones de Intereses y Patrimonio (DIP) de autoridades públicas desde InfoProbidad (Ley N° 20.880). |
| `compras_publicas_buscar` | `query` *(str)*, `tipo` *(str, opc)*, `organismo` *(str, opc)* | Busca licitaciones, órdenes de compra, proveedores y tratos directos en Mercado Público / ChileCompra (datos abiertos OCDS y API oficial). |
| `compras_publicas_cruzar_probidad` | `rut_entidad_o_proveedor` *(str)*, `nombre` *(str, opc)* | Cruza RUT entre Mercado Público e InfoProbidad para detectar potenciales inhabilidades o conflictos de interés (Art. 4 Ley N.° 19.886 / Ley N.° 21.634). |
| `cplt_buscar_amparos` | `query` *(str)*, `organismo` *(str, opc)*, `estado` *(str, opc)* | Busca decisiones de amparo del Consejo para la Transparencia (CPLT) en datos abiertos sobre acceso a la información (Ley N.° 20.285). |
| `cplt_buscar_lobby` | `query` *(str)*, `tipo` *(str, opc)*, `institucion` *(str, opc)* | Consulta registros abiertos de audiencias, viajes, donativos y sujetos pasivos en InfoLobby / CPLT (Ley N.° 20.730). |
| `generar_grafo_vinculos` | `nodes`, `edges`, `title` | Modela redes societarias, parentescos y relaciones de interés público en diagramas Mermaid y exportaciones JSON. |

### I. Peritaje Documental y Tramitación OJV
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `ocr_extract_pdf` | `pdf_path`, `start_page`, `end_page`, `force_ocr`, `dpi`, `lang` | Extrae texto nativo o ejecuta OCR pericial (Tesseract) sobre expedientes judiciales escaneados y escrituras públicas notariales. |
| `compile_legal_dossier` | `markdown_content`, `output_pdf_path`, `annexes` | Compila escritos judiciales en formato PDF A4 institucional, ensambla anexos documentales foliados y genera versión optimizada. Genera además el documento de trabajo en Word (.docx) editable. |
| `export_brief_ojv` | `titulo`, `tribunal`, `comparecencia`, `hechos`, `derecho`, `peticiones`, `otrosies` | Genera y formatea un escrito judicial formal para la Oficina Judicial Virtual (OJV) en `.html`, `.md`, `.txt` y `.json`. |
| `generar_documento` | `tipo` *(str)*, `hechos` *(str)*, `peticiones` *(str)*, `objeto`/`derecho`/`dictamen`/`normas`/`doctrina`/`jurisprudencia` *(opc)* | Genera documentos de trabajo en Word (.docx editable) más HTML/MD/TXT/JSON: demanda civil, recurso de protección, demanda laboral, contrato PPA — o el **informe en derecho** (tipo `informe`): describe los **hechos del caso**, transcribe **íntegro en el cuerpo** el artículo de cada norma citada —con su cita `[BCN - …]` y su enlace— e incorpora doctrina y jurisprudencia. Una cita sin su texto literal queda declarada «sin fuente verificable»: no se cita a ciegas. |

### J. Privacidad (ARCO) y Propiedad Industrial (INAPI)
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `privacidad_tramitar_arco` | `tipo_derecho`, `solicitante`, `rut`, `datos_solicitados` | Tramita y redacta modelos oficiales de respuesta a solicitudes de Acceso, Rectificación, Cancelación u Oposición (Ley N° 19.628). |
| `inapi_cease_and_desist` | `marca_afectada`, `titular`, `infractor`, `hechos_infraccion` | Redacta cartas notariales formales de Cese y Desistimiento por infracción marcaria (Ley N° 19.039) o derechos de autor (Ley N° 17.336). |
| `inapi_buscar_marcas` | `marca` *(str)*, `clase_niza` *(str, opc)* | Consulta registros públicos y datos abiertos de marcas ante INAPI (Ley N.° 19.039) con caché local y degradación honesta offline. |
| `inapi_evaluar_marca` | `marca_propuesta`, `clase_niza`, `consultar_inapi` *(bool, opc)* | Evalúa la viabilidad y distintividad de un signo en el Clasificador de Niza ante INAPI (con consulta opcional a datos abiertos). |

### K. Investigación Analítica Asistida (Google NotebookLM)
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `notebooklm_list_notebooks` | *(ninguno)* | Lista todos los cuadernos de investigación jurídica creados con metadatos y fuentes. |
| `notebooklm_create_notebook` | `title` *(str)* | Crea un nuevo cuaderno de investigación jurídica estructurado en NotebookLM. |
| `notebooklm_add_source` | `notebook_id`, `file_path`, `title` | Ingesta expedientes, sentencias o doctrina local como fuentes probatorias en el cuaderno. |
| `notebooklm_query` | `notebook_id`, `prompt` | Ejecuta consultas de alta precisión con citas exactas referenciadas (*grounded citations*). |

### L. Práctica Forense Inmobiliaria, Títulos CBR y Mandato Judicial
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `cbr_estudio_titulos` | `inscripciones` *(list)*, `anios_requeridos` *(int)* | Audita la cadena de dominio decenal (10 años, Arts. 2510-2511 Código Civil) e inscripciones CBR detectando rupturas en la tradición, gravámenes no alzados o falta de posesión efectiva. |
| `cbr_checklist_documentos` | `tipo_inmueble` *(str)* | Retorna el checklist exhaustivo de documentos obligatorios para estudio de títulos (GP 30 años, dominio vigente, certificados DOM, TGR). |
| `cpc_validar_mandato` | `texto_mandato` *(str)* | Audita formalmente el otrosí o escritura de patrocinio y poder (Ley N° 18.120), verificando facultades ordinarias (Art. 7 inc. 1) y extraordinarias expresas (Art. 7 inc. 2 CPC: transigir, percibir, desistirse). |

### M. Derecho Intertemporal y Consultas BCN Históricas
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `bcn_get_ley_historica` | `numero` *(int)*, `fecha` *(str)*, `articulo` *(str, opc)* | Consulta el texto de una ley chilena vigente en una fecha histórica específica (`YYYY-MM-DD`) en la BCN para control de ultraactividad y derecho transitorio. |
| `bcn_get_codigo_historico` | `codigo` *(str)*, `fecha` *(str)*, `articulo` *(str, opc)* | Consulta un Código de la República (Civil, Trabajo, CPC, Penal) en una fecha histórica pasada (`YYYY-MM-DD`). |

### N. Sector Público, Regulación y Verificación de RUT
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `rut_validar_chile` | `rut` *(str)* | Valida algoritmicamente un RUT chileno de persona natural o jurídica usando el algoritmo oficial Módulo 11 y genera formato canónico. |
| `entes_consultar_organo` | `organo` *(str)* | Consulta la ley orgánica, competencias, facultades fiscalizadoras y vías de reclamo judicial/administrativo de órganos públicos (SII, CMF, CGR, DT, SERNAC, FNE, SMA, CPLT). |

### O. Análisis Forense de Sentencias Judiciales y Proveídos OJV
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `pjud_analizar_sentencia` | `texto_sentencia` *(str)* | Desglosa estructuralmente una sentencia judicial conforme al Art. 170 CPC y Auto Acordado de 1907 (expositiva, considerativa de hecho/derecho, resolutiva, votos disidentes y costas Art. 144 CPC). |
| `pjud_interpretar_proveido` | `texto_proveido` *(str)* | Interpreta el significado jurídico y las cargas procesales de proveídos frecuentes en la OJV (*"Téngase presente"*, *"Como se pide"*, *"Traslado"*, *"Autos para fallo"*). |

### P. Resoluciones Administrativas y Tribunales Especiales
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `sii_buscar_resoluciones_y_oficios` | `query` *(str)*, `anios` *(list, opc)* | Busca Resoluciones Exentas y Oficios de Jurisprudencia Administrativa del Director del SII (Art. 26 Código Tributario). |
| `tdlc_buscar_icg_y_dictamenes` | `query` *(str)* | Busca en la jurisprudencia del TDLC: sentencias contenciosas, dictámenes no contenciosos e Instrucciones de Carácter General (ICG). |
| `cmf_buscar_sanciones` | `query` *(str)* | Busca en el registro oficial de Resoluciones Sancionatorias y procedimientos de sanción aplicados por la CMF. |
| `ambiental_buscar_jurisprudencia` | `query` *(str)*, `tribunal` *(str, opc)* | Busca en los Compendios Anuales de Jurisprudencia Ambiental y fallos de los Tribunales Ambientales (1TA, 2TA, 3TA). |
| `ambiental_consulta_maestra` | `consulta` *(str)*, `limite` *(int, opc)*, `incluir_subgrafo` *(bool, opc)* | El módulo especial de derecho ambiental (§2 quinquies): consulta las 886 sentencias de los Tribunales Ambientales, los anuarios y boletines 2TA/3TA, la biblioteca ambiental (libros del Concurso de Comentarios, informes en derecho, foros, manuales y material docente) y la doctrina ambiental; devuelve plan, texto literal y citas `[Hugging Face - <archivo>]`. |
| `diario_oficial_consultar` | `fecha` *(str, opc)*, `seccion` *(str, opc)*, `query` *(str, opc)* | Consulta sumarios del Diario Oficial de la República de Chile (normas generales, particulares, avisos destacados y extractos societarios). |
| `suseso_buscar_normativa` | `query` *(str)*, `tipo` *(str, opc)* | Busca circulares, dictámenes y compendios de seguridad social de la SUSESO (Ley N.° 16.744, licencias médicas y CCAF). |
| `sernac_buscar_consumidor` | `query` *(str)*, `categoria` *(str, opc)* | Busca circulares interpretativas, alertas de seguridad de productos y juicios colectivos públicos del SERNAC (Ley N.° 19.496). |
| `tta_buscar_sentencias` | `query` *(str)*, `tribunal` *(str, opc)*, `anio` *(str, opc)* | Busca sentencias públicas de los Tribunales Tributarios y Aduaneros (Ley N.° 20.322 / Ley N.° 21.713). |

### Q. Academia Judicial de Chile y Biblioteca Online de Markdown
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `academia_judicial_buscar_guias` | `query` *(str)*, `materia` *(str, opc)* | Busca en las Guías Oficiales de Formación y Buenas Prácticas Judiciales de la Academia Judicial (Penal, Determinación de Penas, Laboral, Familia, Ética, IA). |
| `biblioteca_compilar_manifiesto` | `generar_bundles` *(bool, opc)* | Compila el catálogo y métricas de la biblioteca online de Markdown y genera los paquetes para Hugging Face, GitHub Releases y Google Drive. |
| `huggingface_search_dataset` | `query` *(str)*, `limit` *(int, opc)* | Busca en el dataset público de Hugging Face (doctrina, guías, jurisprudencia y grafos) y devuelve las rutas de archivo, el enlace del dataset y **los pasajes de texto (`extractos`) con su corchete de cita**, listos para citar. |

### R. Telemetría Ética, Métricas de Adopción y Actualizaciones Automáticas
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `suite_telemetria_stats` | *(ninguno)* | Consulta estadísticas globales de adopción, descargas en PyPI (pypistats.org), comunidad GitHub y capacidades locales instaladas. |
| `suite_verificar_actualizacion` | `forzar` *(bool, opc)* | Comprueba en segundo plano si existe una versión más reciente en PyPI o GitHub con instrucciones precisas para agentes de IA. |
| `suite_auto_update` | *(ninguno)* | Ejecuta la actualización automática y segura de la Suite en el entorno local (vía git pull o pip install --upgrade). |

### S. Knowledge Graph Jurídico y Optimización de Tokens (el motor interno `legal_graphify.py`)
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `graphify_consulta_subgrafo` | `query` *(str)*, `max_hops` *(int, opc)*, `incluir_mermaid` *(bool, opc)* | Consulta el Knowledge Graph Jurídico de Doctrina Chilena (LegalGraphify), extrayendo subgrafos sintéticos hiper-densos (normas BCN, criterios CS, tratadistas y operativa procesal) con un ahorro mediano del 99,9 % de tokens (ficha mediana: 91 tokens frente a la obra completa: 96.536) respecto a la lectura del texto doctrinal completo. Medición reproducible en [`docs/medicion_tokens.md`](docs/medicion_tokens.md). |
| `graphify_trazar_camino` | `origen` *(str)*, `destino` *(str)*, `solo_sustantivo` *(bool, opc)* | Calcula y traza los caminos relacionales mínimos entre dos conceptos o normas jurídicas en LegalGraphify; con `solo_sustantivo=True` usa la capa sustantiva del grafo multiplex (excluyendo puentes editoriales). |
| `graphify_explicar_institucion` | `query` *(str)* | Genera una explicación dogmática 360° de una institución jurídica en LegalGraphify: definición, sustento positivo BCN, criterios de la Corte Suprema, operativas procesales y grado topológico. |
| `graphify_analizar_impacto` | `objetivo` *(str)* | Calcula el radio de afectación topológico (Blast Radius) cuando una norma legal o institución jurídica sufre una reforma legal o giro jurisprudencial, identificando entidades afectadas en grado 1 (directo) y grado 2 (cascada). |
| `graphify_god_nodes` | `top_n` *(int, opc)*, `solo_sustantivo` *(bool, opc)* | Identifica los pilares dogmáticos estructurales (God Nodes) del sistema jurídico chileno según PageRank y centralidad (con ponderación multiplex opcional para atenuar súper-hubs editoriales). |
| `jurimetria_analizar_corpus` | `modo` *(str, opc)*, `coleccion` *(str, opc)*, `norma_filtro` *(str, opc)*, `top_k` *(int, opc)* | Análisis jurimétrico e investigación académica empírica: PageRank dirigido y HITS (Authority/Hub) sobre la red sustantiva de citaciones, auditoría de resolución de entidades y ruido OCR, más estadísticas longitudinales exactas (año, sala CS, recurso, resultado normalizado y Baremo UF/CLP) con trazabilidad de revisión HF. |
| `jurimetria_exportar_investigacion` | `tema` *(str)*, `carpeta_salida` *(str, opc)*, `formatos` *(list, opc)*, `n_muestra` *(int, opc)* | Exporta un paquete reproducible de investigación jurídica: tablas CSV (R/Stata/Python), GraphML (Gephi/Cytoscape), Apache Parquet, muestra estratificada ciega para validación intercodificador (precisión, cobertura, F1, κ de Cohen), `METODOLOGIA_REPRODUCIBLE.md` y citas BibTeX (`referencia.bib`). |
| `gnn_predecir_enlaces` | `nodo_o_consulta` *(str)*, `relacion` *(str, opc)*, `top_k` *(int, opc)* | Predice concordancias normativas, jurisprudencia e instituciones estructuralmente esperadas sobre LegalGraphify usando `LegalGNN` (int8 local), con verificación obligatoria en BCN vía `cita_texto`. |
| `gnn_auditar_brechas_escrito` | `texto` *(str)*, `top_k` *(int, opc)* | Detecta normas invocadas en un borrador y sugiere artículos concordantes, doctrina y jurisprudencia potencialmente omitidos mediante `LegalGNN`. |

### T. Recursos Constitucionales y Estandarización OJV
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `recurso_proteccion_generar` | `recurrente` *(dict)*, `recurrido` *(dict)*, `corte` *(str)*, `acto_u_omision` *(str)*, `garantias_afectadas` *(list)*, `petitorio` *(str)*, `oni` *(dict, opc)*, `anexos` *(list, opc)* | Genera y compila Recursos de Protección y expedientes judiciales OJV formalmente estandarizados conforme al Auto Acordado de la Excma. Corte Suprema (Acta N.° 94-2015), computando el plazo fatal de 30 días corridos, presuma anti-colapso, garantías del Art. 19 CPR, estatutos especiales (Leyes 21.430, 21.545, 19.712, Arts. 175-176 CPP), Orden de No Innovar (ONI) copulativa y compilación PDF con marcadores nativos TOC. Genera además el documento de trabajo en Word (.docx) editable. |

### U. Ecosistema de Agentes Jurídicos Autónomos
| Herramienta MCP | Parámetros | Descripción de Operatividad |
| :--- | :--- | :--- |
| `agent_list` | *(ninguno)* | Lista los 24 perfiles de agentes jurídicos especializados disponibles en Open Legal Chile y sus capacidades operativas. |
| `agent_run` | `agent_name` *(str)*, `task` *(str)*, `context` *(dict, opc)*, `provider` *(str, opc)* | Ejecuta un agente jurídico chileno autónomo en modo determinista soberano (100 % offline, cero API keys) o asistido por LLM multi-proveedor (Ollama, DeepSeek, Claude, Gemini, OpenAI). Ejecuta tareas de litigación, análisis de títulos CBR, probidad CGR, subsunción dogmática o auditoría forense con auto-crítica en 5 dimensiones procesales. |
| `agent_export_subagents` | `target_dir` *(str, opc)*, `format` *(str, opc)* | Exporta los 24 perfiles de agentes jurídicos como subagentes configurados (.json o .md) para su adopción inmediata en entornos de desarrollo agentic como Claude Code (`.claude/subagents`) o Google Antigravity. |

---

### V. Mesa de Entrada de Casos

* **`caso_analizar`**: recibe una carpeta de expediente, un texto o una consulta en lenguaje natural y devuelve un plan —materia, fuero probable, instituciones, herramientas en orden con su por qué, y lo que falta—. No modifica nada ni consulta servicios externos. La materia la decide con reglas (Rol/RIT y palabras clave chilenas), no adivinando.
* **`caso_ejecutar`**: ejecuta ese plan contra las fuentes reales (BCN, PJUD, CGR, DT, SII, CMF, SMA, doctrina indexada y los documentos de la carpeta). Cada paso informa su estado; uno que falla queda anotado con su error y uno sin parámetros se saltea con su motivo. Nunca devuelve un resultado inventado.

## 🏛️ 5. Conectores Oficiales y Datos Abiertos del Estado de Chile

Cada conector fue desarrollado para comunicarse directamente con las plataformas públicas y portales de datos abiertos del Estado, almacenando respuestas en caché local (SQLite / JSON con TTL en disco) para garantizar velocidad, trazabilidad y degradación honesta offline:

1. **📜 Biblioteca del Congreso Nacional (BCN Ley Chile):**
   * *Mecanismo:* Consulta directa al portal público XML de la BCN (`leychile.cl/Consulta/obtxml`).
   * *Cobertura:* Toda la legislación de la República, los 9 Códigos positivos, la Constitución Política y el Código Sanitario, actualizados en tiempo real. **No requiere registro ni API key**.
2. **🏛️ Contraloría General de la República (CGR):**
   * *Mecanismo:* API REST abierta de jurisprudencia administrativa.
   * *Cobertura:* Más de 50.000 dictámenes sobre confianza legítima a contrata, estatuto administrativo y probidad, más 9.600 Informes de Auditoría.
3. **💼 Dirección del Trabajo (DT):**
   * *Mecanismo:* Catálogo institucional abierto de dictámenes y pronunciamientos doctrinales.
   * *Cobertura:* Jurisprudencia vinculante sobre despidos (Art. 161), Ley Karin (Ley 21.643), reducción de jornada 40 Horas (Ley 21.561) y finiquitos.
4. **⚖️ Poder Judicial (PJUD) & Corte Suprema:**
   * *Mecanismo:* Base estructurada local (`jurisprudencia_judicial.db`) con indexación de fallos rectores.
   * *Cobertura:* Sentencias de Unificación de Doctrina Laboral (Art. 483 CT), Recursos de Protección y Casación Civil.
5. **🛡️ Tribunal Constitucional (TC):**
   * *Mecanismo:* Repositorio de requerimientos de inaplicabilidad por inconstitucionalidad (*Art. 93 N° 6 CPR*) y sentencias de inconstitucionalidad (*Art. 93 N° 7 CPR*).
6. **⚡ Comisión Nacional de Energía (CNE):**
   * *Mecanismo:* Portal de Datos Abiertos *Energía Abierta*.
   * *Cobertura:* Capacidad instalada (MW), 1.342 centrales generadoras, 3.754 proyectos en el Sistema de Evaluación de Impacto Ambiental (SEA).
7. **🔌 Panel de Expertos de la Ley Eléctrica:**
   * *Mecanismo:* API pública de discrepancias técnicas y tarifarias.
   * *Cobertura:* Dictámenes vinculantes e inapelables sobre la Ley General de Servicios Eléctricos (*DFL 4/2006*).
8. **🏢 Comisión para el Mercado Financiero (CMF):**
   * *Mecanismo:* Servicio público de consulta normativa.
   * *Cobertura:* Normas de Carácter General (NCG 461, gobiernos corporativos, sostenibilidad) y circulares del mercado bancario y de valores.
9. **💰 Servicio de Impuestos Internos (SII):**
   * *Mecanismo:* Índice oficial de resoluciones y circulares tributarias (2020 a 2026).
10. **🌱 Superintendencia del Medio Ambiente (SMA / SNIFA):**
    * *Mecanismo:* Sistema Nacional de Información de Fiscalización Ambiental (SNIFA).
    * *Cobertura:* Expedientes sancionatorios ambientales y Programas de Cumplimiento (PdC).
11. **🛒 Mercado Público / ChileCompra (`compras_publicas_connector.py`):**
    * *Mecanismo:* Datos abiertos OCDS y API oficial de compras públicas con cruce de RUT en InfoProbidad (Ley N.° 20.880).
    * *Cobertura:* Licitaciones, órdenes de compra, tratos directos, proveedores y detección preliminar de potenciales conflictos de interés (Art. 4 Ley N.° 19.886 / Ley N.° 21.634).
12. **🔍 Consejo para la Transparencia (CPLT) e InfoLobby (`transparencia_cplt_connector.py`):**
    * *Mecanismo:* Datasets abiertos CKAN/JSON/CSV de acceso a la información pública y Ley del Lobby.
    * *Cobertura:* Decisiones de amparo (Ley N.° 20.285) y registros públicos de audiencias, viajes, donativos y sujetos pasivos (Ley N.° 20.730).
13. **📰 Diario Oficial de la República de Chile (`diario_oficial_connector.py`):**
    * *Mecanismo:* Sumarios oficiales por fecha y sección integrados opcionalmente con `vigilante_radar_normativo`.
    * *Cobertura:* Normas generales, normas particulares, avisos destacados y extractos de empresas/sociedades.
14. **🩺 Superintendencia de Seguridad Social (SUSESO, `suseso_connector.py`):**
    * *Mecanismo:* Compendio normativo, circulares y dictámenes administrativos oficiales.
    * *Cobertura:* Seguro social contra accidentes del trabajo y enfermedades profesionales (Ley N.° 16.744), licencias médicas y cajas de compensación.
15. **🛍️ Servicio Nacional del Consumidor (SERNAC, `sernac_connector.py`):**
    * *Mecanismo:* Circulares interpretativas, alertas de seguridad de productos y juicios colectivos públicos.
    * *Cobertura:* Tutela del consumidor bajo la Ley N.° 19.496.
16. **🏛️ Tribunales Tributarios y Aduaneros (TTA) e INAPI Datos Abiertos (`tta_connector.py`, `privacidad_inapi.py`):**
    * *Mecanismo:* Repositorio público de sentencias TTA (Ley N.° 20.322 / Ley N.° 21.713) y búsqueda en registros abiertos de signos distintivos ante INAPI (Ley N.° 19.039).

---

## 📚 6. La Base Doctrinal Canónica y la Dimensión Procesal Forense

En la tradición jurídica chilena, un manual o tratado nunca es un compendio puramente teórico o abstracto: **no hay derecho subjetivo sin acción procesal que lo tutele**.

Open Legal Chile cuenta con una base dogmática de tratados canónicos indexados en SQLite con búsqueda de texto completo **FTS5 y ranking BM25** (`doctrina.db`):

### 📖 Tratadistas Canónicos Digitalizados
* **Teoría General del Acto Jurídico:** Víctor Vial del Río
* **Derecho Sucesorio y Partición:** Manuel Somarriva Undurraga
* **Obligaciones y Derecho de Familia:** René Ramos Pazos
* **Los Contratos (Parte General):** Jorge López Santa María
* **Bienes y Derechos Reales:** Daniel Peñailillo Arévalo
* **Responsabilidad Extracontractual:** Enrique Barros Bourie
* **Derecho Comercial, Sociedades (SpA) e Insolvencia:** Ricardo Sandoval López
* **Bases Fundamentales del Derecho Administrativo:** Eduardo Soto Kloss
* **Derecho Administrativo General:** Jorge Bermúdez Soto
* **Disposiciones Comunes y Juicio Ordinario:** Alejandro Romero Seguel y Fernando Orellana Torres
* **Teoría General de los Recursos Procesales:** Mario Mosquera Ruiz y Cristián Maturana Miquel
* **Derecho Penal (Parte General):** Enrique Cury Urzúa
* **Derecho del Trabajo y Relaciones Laborales:** Sergio Gamonal Contreras
* **Derecho Constitucional y Acciones:** José Luis Cea Egaña
* **Buenas Prácticas Judiciales y Formación:** Academia Judicial de Chile (21 Guías Oficiales)

### 🏛️ Los 7 Pilares de la Dimensión Procesal Forense
Cada institución doctrinal no solo define el instituto, sino que detalla su aplicación práctica en tribunales:

1. **Vía Procesal / Tipo de Procedimiento:** Juicio Ordinario de Mayor Cuantía (Art. 254 CPC), Juicio Sumario (Art. 680 CPC), Juicio Ejecutivo (Art. 434 CPC), Tutela Laboral (Art. 485 CT), Recurso de Protección (Art. 20 CPR).
2. **Tribunal Competente:** Reglas de competencia absoluta (materia, cuantía, fuero) y relativa (territorio) del Código Orgánico de Tribunales (COT).
3. **Legitimación Procesal:** Quién puede demandar (legitimación activa: ej. dueño, poseedor regular en acción publiciana Art. 894 CC, trabajador, sindicato) y contra quién se dirige la pretensión (legitimación pasiva).
4. **Carga Probatoria (*Onus Probandi*):** Asignación de la prueba según el Art. 1698 del Código Civil, estándar de prueba tasada vs. sana crítica, y prueba por indicios (Art. 493 CT).
5. **Medidas Precautorias y Cautelares:** Medidas prejudiciales (Arts. 273 y 279 CPC) y precautorias de aseguramiento del Art. 290 del CPC (secuestro, interventor, retención y prohibición de celebrar actos y contratos).
6. **Plazos Fatales y Términos Probatorios:** Emplazamiento (15/18 días + tabla), términos probatorios (20 días ordinario, 8 días sumario, 10 días ejecutivo) y plazos de recursos (apelación 5/10 días, casación 15 días, protección 30 días corridos).
7. **Defensas y Excepciones Típicas:** Excepciones dilatorias (Art. 303 CPC), excepciones de fondo y perentorias (*exceptio non adimpleti contractus* Art. 1552 CC, caducidad, prescripción extintiva).

### 💡 Optimización de Tokens Medida (mediana 99,9 %; ficha 91 tokens vs. obra 96.536)
Mediante el compilador [`scripts/doctrina_parser.py`](scripts/doctrina_parser.py), los textos crudos y transcripciones doctrinales son depurados de ruido editorial y convertidos en **Markdown de Alta Densidad Dogmática** para alimentar el grafo. Ese compilador **no promete un ahorro propio**: los ahorros que publica este proyecto son los del grafo al consultar un subgrafo en vez de la obra completa, y se miden, no se estiman — ver [`docs/medicion_tokens.md`](docs/medicion_tokens.md).

---

## ⚖️ 7. Módulos Forenses y Pedagógicos de Especialidad

### 🔍 A. Motor de Crítica Forense en 5 Dimensiones (`critique.py`)
Inspirado en los mecanismos de auto-revisión y auditoría de calidad de escritos judiciales, evalúa borradores en 5 dimensiones obligatorias:
1. **Jerarquía Normativa y Legalidad:** Comprueba conformidad con la Constitución y leyes vigentes, purga de terminología de *Common Law* y estándar de citación oficial.
2. **Doctrina y Jurisprudencia Aplicable:** Exige fundamentación en los criterios rectores de la Corte Suprema, CGR o DT.
3. **Estructura Forense OJV (Ley N° 20.886):** Fiscaliza la presencia de presuma, comparecencia, relación fáctica, fundamentación de derecho, petitorio y otrosíes.
4. **Coherencia Fáctica y Carga Probatoria (Art. 1698 CC):** Evalúa la congruencia entre hechos afirmados y la pretensión deducida.
5. **Compuertas Éticas y Plazos Fatales:** Advierte sobre riesgos de preclusión y exige la validación humana de un abogado habilitado.

### ⏱️ B. Vigilante Procesal de Proveídos (`docket_watcher.py`)
Automatiza el control procesal del despacho:
* **Lectura de Proveídos:** Detecta y clasifica resoluciones judiciales de la OJV (*"traslado"*, *"autos para resolver"*, *"téngase por contestada"*, *"recibida la causa a prueba"*).
* **Cómputo de Plazos Fatales:** Calcula automáticamente el vencimiento de plazos en días hábiles judiciales (excluyendo domingos y feriados conforme al Art. 66 del CPC).
* **Vigilancia Contractual:** Monitorea ventanas críticas de desahucio y preaviso en contratos civiles y comerciales.

### 🎓 C. Simulador Socrático de Examen de Grado (`examen_grado.py`)
Diseñado para la preparación rigurosa del examen final de licenciatura en Derecho:
* **Interrogador Dinámico:** Plantea preguntas doctrinales y contrapreguntas socráticas exigiendo exactitud conceptual.
* **Generador de Cédulas:** Genera cédulas completas por materia (Derecho Civil y Derecho Procesal) con pauta de corrección para el docente.
* **Flashcards Mnemotécnicas:** Fichas de estudio rápido con definiciones sacramentales y plazos procesales fatales.

### 🤝 D. Clínica Jurídica y Lenguaje Claro (`clinica_juridica.py`)
Herramienta de vinculación con el medio y asistencia judicial social:
* **Traductor a Lenguaje Claro:** Transforma resoluciones judiciales densas en explicaciones accesibles y pedagógicas para usuarios de escasos recursos.
* **Triaje Social de Casos:** Fichas de ingreso estructuradas para causas de alimentos, violencia intrafamiliar y juicios de precario.
* **Auditoría de Pasantes:** Revisa formalmente los escritos de estudiantes en práctica antes del visado y firma del abogado tutor.

### 🌐 E. Modelado de Redes y Probidad Pública (`grafo_vinculos.py` e `infoprobidad_connector.py`)
* **Extracción InfoProbidad:** Parsea Declaraciones de Intereses y Patrimonio (DIP) bajo la Ley N° 20.880.
* **Grafos de Vínculos:** Modela relaciones societarias, vínculos familiares y relaciones contractuales con el Estado en diagramas Mermaid y estructuras JSON.

### 📑 F. Peritaje OCR y Compilador de Expedientes (`forensic_ocr.py` y `pdf_dossier_compiler.py`)
* **OCR Pericial:** Extracción de texto de fojas escaneadas con preservación de fidelidad documental.
* **Compilador A4 Foliado:** Ensambla demandas, recursos y anexos probatorios en un expediente único con carátula institucional y foliado electrónico.

### 🏡 G. Estudio de Títulos Inmobiliarios, CBR y Mandato Judicial (`cbr_titles.py`)
* **Estudio Decenal de Dominio (10 años):** Reglas de prescripción adquisitiva extraordinaria (Arts. 2510 y 2511 Código Civil), saneamiento de vicios y auditoría de los 4 registros del CBR (Propiedad, Hipotecas y Gravámenes, Interdicciones y Prohibiciones, Repertorio).
* **Detección de Banderas Rojas:** Alerta automática sobre rupturas en la tradición, falta de posesión efectiva o de inscripción especial de herencia (Art. 688 CC), embargos y medidas precautorias.
* **Auditoría de Mandatos Judiciales (Ley N° 18.120 y Art. 7 CPC):** Verificación de patrocinio habilitado y comprobación expresa de las facultades extraordinarias del Art. 7 inc. 2 CPC (desistirse, transigir, percibir, comprometer).

### ⚖️ H. Analizador Estructural de Sentencias y Proveídos OJV (`sentencias_parser.py`)
* **Desglose Estructural Art. 170 CPC:** Segmentación automática de sentencias conforme al Auto Acordado de 1907 (parte expositiva, considerandos de hecho y considerandos de derecho, parte resolutiva y votos disidentes o prevenciones).
* **Régimen de Costas (Art. 144 CPC):** Detección de condena total o exención por haber litigado con motivo plausible.
* **Intérprete de Proveídos OJV:** Análisis de cargas procesales y efectos jurídicos de decretos de mera tramitación (*"Téngase presente"*, *"Como se pide"*, *"Traslado"*, *"Autos para fallo"*).

### 🌿 I. Tribunales Ambientales y Compendios de Jurisprudencia (`tribunales_ambientales_connector.py`)
* **Los 3 Tribunales Ambientales (Ley N° 20.600):** Cobertura del 1TA (Antofagasta), 2TA (Santiago) y 3TA (Valdivia).
* **Compendios Anuales de Jurisprudencia Ambiental:** Catálogo y buscador de anuarios y criterios sistematizados sobre demandas por Daño Ambiental (Art. 17 N° 2), reclamaciones contra la SMA (Art. 17 N° 1 y 3) y humedales urbanos (Ley N° 21.202).

### 🏛️ J. Academia Judicial de Chile y Biblioteca Online de Markdown (`academia_judicial_connector.py` y `online_library_sync.py`)
* **Guías Oficiales de Formación Judicial:** Ingesta y consulta de las 22+ guías oficiales de `guias.academiajudicial.cl` (Penal, Determinación de Penas, Preparación de Juicio Oral, Familia, Laboral, Ética e Inteligencia Artificial en tribunales).
* **Biblioteca Online en Markdown:** Publicación y empaquetado gratuito del corpus para Hugging Face Datasets ([`pablobenavidesj/doctrina-jurisprudencia-chile`](https://huggingface.co/datasets/pablobenavidesj/doctrina-jurisprudencia-chile)), releases comprimidos de GitHub y carpetas estructuradas para Google Drive y Google NotebookLM.
* **Catálogo eficiente para agentes (2026-09-25):** el dataset suma `llms.txt` (mapa del corpus y formato de cita), `data/catalogo/instituciones_lite.jsonl` (fichas sin el texto íntegro: 11,5 MB en vez de 83,6 MB), `data/catalogo/train_lite.jsonl` (índice de obras: 0,1 MB en vez de 74,9 MB), `data/catalogo/indice_citas.jsonl` (documento · secciones · enlace directo para citas a pie de página) y `data/catalogo/indice_agentes.json` (rutas «tema → archivo»).
* **Textos íntegros nuevos (2026-09-25):** `jurisprudencia_tc/` con las **966 sentencias del Tribunal Constitucional** de los últimos dos años en Markdown (ficha de cita + texto completo, descargadas del buscador oficial) y `publicaciones_ambientales/` con los **anuarios y boletines de los Tribunales Ambientales** (78 publicaciones). Se convierten con `scripts/tc_pdfs_a_md.py` y `scripts/publicaciones_a_md.py`.
* **Dataset de entrenamiento aparte:** las versiones plenas (`train.jsonl` 74,9 MB e `instituciones.jsonl` 83,6 MB) viven en [`pablobenavidesj/doctrina-jurisprudencia-chile-training`](https://huggingface.co/datasets/pablobenavidesj/doctrina-jurisprudencia-chile-training); el dataset principal quedó en ~168 MB con el corpus íntegro en `doctrina/` y las versiones «puntero».
* **Jurisprudencia ampliada:** 886 sentencias de los Tribunales Ambientales (1TA 111 · 2TA 441 · 3TA 334), 78 publicaciones oficiales de jurisprudencia ambiental (anuarios y boletines 2TA/3TA), 70 536 sentencias de la Corte Suprema y 967 del Tribunal Constitucional de los últimos dos años, con rol, sala, fecha, recurso, resultado y ministros (los textos de la Suprema quedan bajo sesión PJUD; el TC incluye enlace al PDF oficial).
* **Biblioteca ambiental (2026-09-28):** colección `biblioteca_ambiental/` con **88 documentos** convertidos a Markdown —los 6 libros del Concurso Nacional de Comentarios de Sentencias, los 14 informes en derecho de los Tribunales Ambientales, los foros, manuales y material docente— más los anuarios y boletines al día (79 publicaciones). El módulo especial `ambiental_consulta_maestra` (herramienta 87) consulta todo junto con `openlegal ambiental "…"`.
* **Catálogo Rápido e Indexado en Memoria para Hugging Face (2026-09-30):** La búsqueda remota en Hugging Face (`online_library_sync.py`) integra resolución instantánea sobre las 25.556 instituciones dogmáticas (`instituciones_lite.jsonl`) y las 70.536 causas judiciales, con lectura local directa (0 ms) de textos ya presentes en el repo, extractos literales garantizados y citas oficiales estandarizadas (`[Hugging Face - ...]`).
* **Pipeline de Ingesta Masiva y Grounding (`scripts/ingestar_lote_masivo.py`):** Ingesta por lote de colecciones documentales (.pdf, .docx, .txt, .md) con normalización ortotipográfica RAE/ASALE, compresión de tokens, y sincronización consolidada (FTS5 doctrina.db, LegalGraphify y catálogos) sin degradación de rendimiento.

### 🧠 K. El grafo interno: reducción de tokens con conocimiento conectado (`legal_graphify.py`)
* **Grafo Multidimensional de Dogmática Jurídica:** 20.990 nodos interconectados (instituciones dogmáticas, artículos de los Códigos BCN, fallos rectores de la Corte Suprema y del Tribunal Constitucional, publicaciones de los Tribunales Ambientales, biblioteca ambiental y tratadistas canónicos) y 51.590 aristas relacionales (427 comunidades ontológicas).
* **Índice Invertido O(1) de Alta Velocidad (2026-09-30):** Indexación de labels, tokens y definiciones en memoria con resolución de nodos en **0,006 ms (9.000x más rápido que regex lineal)**, permitiendo consultas instantáneas de subgrafos y blast radius topológico sobre grafos masivos.
* **Ahorro de Tokens Medido (mediana 99,9 %; medición 2026-09-28 sobre 9.863 instituciones):** En lugar de inyectar la obra doctrinal completa (mediana 96.536 tokens; máximo 313.985), el motor extrae un subgrafo conexo hiper-denso de 27 a 544 tokens (mediana 91) en formato estructurado (definición canónica, artículos concordantes, criterio CS rector y operativa procesal forense). Medición reproducible con `.venv/bin/python scripts/medir_ahorro_tokens.py` → [`docs/medicion_tokens.md`](docs/medicion_tokens.md).
* **Diagramas Mermaid en Vivo:** Generación de diagramas de flujo relacional para visualizar el razonamiento dogmático de cada institución en tiempo real.
* **Integración con Graphify (grafo de código + grafo jurídico):** Cómo se fusionan ambos grafos, qué se midió y por qué no se mantiene un fork, en [`docs/integracion_graphify.md`](docs/integracion_graphify.md).
* **Comando CLI y Herramienta MCP:** Disponible como `openlegal graph "concepto"` y mediante la herramienta MCP `graphify_consulta_subgrafo`. Compatible con Graphify Labs CLI (`python -m graphify query "..."`) y exportación interactiva a navegador (`graphify-out/graph.html`).

---

## 🧠 8. Catálogo de Skills y Subagentes (19 Especialidades)

El directorio `agents/` incluye **19 perfiles de especialidad jurídica** adaptados al sistema continental chileno (importados y des-anglosajonizados de *claude-for-legal*):

1. **`chilean-employment-legal`** (`agente-laboral`): Despidos (Art. 161/160 CT), Ley Karin (21.643), 40 Horas (21.561), finiquitos y doctrina DT.
2. **`chilean-litigation-legal`** (`agente-litigios`): Demandas OJV Ley N° 20.886, recursos de protección estandarizados (Acta N.° 94-2015), cronología de hechos, recursos procesales y medidas precautorias.
3. **`chilean-real-estate-cbr`** (`agente-inmobiliario`): Estudio de títulos decenal (10 años), tradición dominical, gravámenes hipotecarios, prohibiciones registrales y mandatos judiciales (Art. 7 CPC).
4. **`chilean-dogmatic-graphify`** (`agente-dogmatico`): Estratega de alta dogmática, subsunción técnico-jurídica, el corpus doctrinal completo (7.399 obras y artículos + 24 guías de la Academia Judicial) y deducción con subgrafos LegalGraphify (ahorro de tokens mediano: 99,9 %; ficha 91 vs. obra 96.536).
5. **`chilean-administrative-legal`** (`agente-regulatorio`): Dictámenes e informes CGR, compras públicas (Ley 19.886) y vigilancia regulatoria.
6. **`chilean-energy-legal`** (`agente-energia`): Contratos PPA de clientes libres, transmisión eléctrica Ley 20.936 y discrepancias del Panel de Expertos.
7. **`chilean-environmental-legal`** (`agente-ambiental`): Fiscalizaciones SMA (SNIFA), infracciones a RCAs y Programas de Cumplimiento.
8. **`chilean-contract-legal`** (`agente-contratos`): Revisión de contratos, NDAs, cláusula penal (CC) y Ley 19.496 de Protección al Consumidor.
9. **`chilean-corporate-legal`** (`agente-corporativo`): Constitución de SpA (Ley 20.659) y S.A. (18.046), compliance CMF/SII y libre competencia (DL 211).
10. **`chilean-forensic-evidence`** (`agente-forense`): Peritaje documental de expedientes escaneados, OCR PaddleOCR/Tesseract y auditoría red-team.
11. **`chilean-probity-investigation`** (`agente-probidad`): Cruce de declaraciones patrimoniales DIP (InfoProbidad) y conflictos de interés.
12. **`chilean-dossier-assembly`** (`agente-expedientes`): Ensamblaje pericial de expedientes foliados con separadores probatorios y marcadores TOC.
13. **`chilean-notebooklm-grounding`** (`agente-investigacion-ia`): Investigación con citas fidedignas conectada a Google NotebookLM.
14. **`chilean-socratic-bar-exam`** (`agente-grado`): Interrogador socrático para egresados de derecho que preparan su Examen de Grado.
15. **`chilean-docket-watcher`** (`agente-vigilante`): Monitoreo de proveídos de la OJV y cálculo de plazos fatales en días hábiles judiciales.
16. **`chilean-legal-clinic`** (`agente-clinica`): Asistencia jurídica social para consultorios CAJ y traductor a Lenguaje Claro.
17. **`chilean-privacy-ip`** (`agente-propiedad-datos`): Tramitación de Derechos ARCO (Ley 19.628) y factibilidad marcaria ante INAPI.
18. **`chilean-doctrine-ingestion`** (`agente-ingestor`): Asimilación e ingesta de doctrina jurídica chilena, conversión a Markdown canónico RAE/ASALE y sincronización en caliente del Knowledge Graph y SQLite FTS5.
19. **`chilean-case-intake`** (`agente-mesa`): Mesa de entrada de casos: carpeta, texto o consulta → plan de herramientas → ejecución → expediente, con lo que falte declarado y la compuerta de revisión.
20. **`chilean-contradictorio-goldfish`** (`critique_documento` modo `goldfish`): Auditoría adversarial mediante el paradigma **Elephant-Goldfish** (`google/elephant-goldfish-model`): un Agente *Goldfish* de contexto aislado (sin acceso a la estrategia ni sesgo de confirmación del redactor) ataca la admisibilidad, prescripción, personería y suficiencia probatoria del borrador antes de ingresarlo en la OJV.
21. **`chilean-workspace-legal-flow`**: Automatización del despacho jurídico integrando el MCP de Open Legal Chile con **Google Workspace MCP** en Google Antigravity y Claude Code (Docs para informes con citas a pie de página, Sheets para el Baremo de Daño Moral PJUD en UF/CLP y control de plazos del Art. 66 CPC, Calendar para audiencias y Drive para expedientes).

### 🤖 Motor de Agentes Jurídicos Autónomos (`agents_runtime.py`)
La suite incorpora un runtime de agentes con dos modalidades de ejecución:
1. **Modo Determinista Soberano (100 % Offline, Cero API Keys):** Pipelines deterministas especializados que resuelven tareas forenses complejas (generación y ensamblaje de recursos de protección, auditoría decenal de títulos CBR, fiscalización DIP CGR, tutelas laborales, asimilación dogmática) utilizando únicamente las herramientas locales de Open Legal Chile sin enviar datos a servidores externos.
2. **Modo Asistido por LLM (ReAct Multi-Proveedor):** Orquestación de agentes con modelos externos o locales (Ollama, DeepSeek, Claude, Gemini, OpenAI) con ciclos de *Pensamiento / Acción / Observación*, inyección de doctrina y auto-crítica forense en 5 dimensiones.

---

## 💻 9. Guía Completa de la Consola CLI (`openlegal`)

Open Legal Chile incluye una potente interfaz de línea de comandos accesible mediante `openlegal`:

```bash
# Menú interactivo de la consola (opciones [0] a [18])
openlegal

# Listar agentes jurídicos autónomos disponibles (19 perfiles)
openlegal agent list

# Ejecutar un agente en modo determinista soberano (100 % local)
openlegal agent run litigios "Generar recurso de protección por corte arbitrario de agua potable"
openlegal agent run inmobiliario "Auditar cadena de dominio CBR decenal"
openlegal agent run ingestor /ruta/al/archivo.pdf

# Conversación interactiva con un agente especializado
openlegal agent chat dogmatico

# Exportar perfiles de subagentes para Google Antigravity o Claude Code
openlegal agent export --format antigravity

# Servidor MCP estándar para agentes de IA (93 herramientas; modo router: OPENLEGAL_PROFILE=router)
openlegal mcp

# Chat jurídico interactivo con RAG soberano chileno
openlegal chat

# Búsqueda jurídica universal cruzada en los 10 organismos del Estado
openlegal search "confianza legitima contrata"

# Auditar un escrito bajo las 5 dimensiones forenses
openlegal critique escrito.txt

# Generar un borrador procesal formal OJV
openlegal generate demanda_civil

# Iniciar interrogación socrática para Examen de Grado
openlegal grado civil

# Analizar un proveído judicial y calcular sus plazos fatales
openlegal vigilar "Téngase por contestada la demanda y traslado para réplica"

# Traducir una resolución a Lenguaje Claro para usuarios de consultorio
openlegal clinica "Autos para fallo"

# Tramitar solicitud de Derechos ARCO de datos personales
openlegal arco

# Evaluar viabilidad de marca en INAPI
openlegal inapi "InnoJuris"

# Ejecutar auditoría integral 360° del sistema
openlegal audit

# Exportar escrito formal OJV a HTML, Markdown y JSON
openlegal export

# Búsqueda en los tratados canónicos de Derecho Chileno (FTS5 BM25)
openlegal doctrina "simulacion y error sustancial"

# Consultar las guías de formación de la Academia Judicial
openlegal guias "determinacion de penas"

# El módulo especial de derecho ambiental (sentencias TA, anuarios, boletines y biblioteca)
openlegal ambiental "daño ambiental en humedales urbanos"

# Consultar estadísticas globales de adopción (PyPI / GitHub)
openlegal stats

# Comprobar y ejecutar la auto-actualización de la Suite
openlegal update

# Mesa de entrada y análisis de causas con espacio de trabajo local y grafo interactivo
openlegal caso "Causa RIT T-456-2024 ante Juzgado del Trabajo"

# Búsqueda vectorial híbrida (Dense Similitud Coseno + BM25 FTS5 con RRF) sobre Códigos y CPR
openlegal vector "despido por necesidades de la empresa"

# Pre-calentar caché local con los Códigos de la República y jurisprudencia unificada
openlegal cache warm

# Diagnóstico real de la suite (mide OCR, corpus, grafo, citas y herramientas MCP)
openlegal doctor
openlegal check   # alias del anterior
```

---

## 🛡️ 10. Certificación de Auditoría Institucional 360° (AUDIT.md)

Open Legal Chile está certificado mediante una suite de auditoría integral de **9 capas** que se ejecuta tanto localmente como en GitHub Actions:

```bash
./audit.sh
# O vía CLI:
openlegal audit
```

| Capa / Dimensión | Herramienta Estándar | Estado / Certificación |
| :--- | :--- | :--- |
| **1. Vulnerabilidades SCA** | `pypa/pip-audit` | **0 vulnerabilidades conocidas** (CVEs neutralizados) |
| **2. Seguridad SAST** | `PyCQA/bandit` | **0 fallas de inyección o deserialización** |
| **3. Semántica OWASP** | `semgrep/semgrep` | **0 hallazgos bloqueantes** (201 reglas analizadas) |
| **4. Fuga de Secretos** | `Yelp/detect-secrets` | **Zero Data Leak** (Cero llaves o credenciales expuestas) |
| **5. Tipado Estático** | `python/mypy` | **0 errores en modo estricto en 46 archivos fuente** |
| **6. Linter & PEP** | `astral-sh/ruff` | **100% de reglas de arquitectura y estilo aprobadas** |
| **7. Anti-Sobreingeniería**| `Ponytail` & `vulture`| **Filosofía Ponytail: Cero código muerto (*Lean already. Ship*)** |
| **8. Mantenibilidad** | `rubik/radon` | **Rango A en lógica sustantiva y conectores** |
| **9. Pruebas Funcionales** | `pytest-dev/pytest` | **500/500 pruebas unitarias superadas satisfactoriamente** |

Consulta el informe institucional pormenorizado en [`AUDIT.md`](AUDIT.md).

---

## 🧪 11. Pruebas Automatizadas y Verificación Continua

```bash
python3 -m pytest -n auto -q
# ============================== 500 passed in 44.59s ==============================
```

> Las pruebas se ejecutan en paralelo con `pytest-xdist` completando las 500 pruebas en menos de
> 45 segundos. Varias consultan en vivo portales del Estado (BCN, DT, CGR, PJUD). Las que fallan
> por indisponibilidad de red se saltan con `pytest.skip`, garantizando resiliencia sin falsos positivos.

* **`.github/workflows/ci.yml`:** Matriz de integración continua en Ubuntu y Windows probando Python 3.10, 3.11, 3.12, 3.13 y 3.14.
* **`.github/workflows/audit.yml`:** Auditoría de seguridad y calidad estricta en cada commit y Pull Request.
* **`.github/workflows/state-api-monitor.yml`:** Monitor programado diario que verifica la disponibilidad y tiempos de respuesta de los portales del Estado de Chile.
* **`scripts/bench_rendimiento.py`:** Benchmarks versionados (arranque MCP, carga del grafo, FTS trigram, consulta ambiental y `consulta_maestra`) que escriben su serie en [`docs/bench_rendimiento.md`](docs/bench_rendimiento.md); `--comparar` imprime los deltas contra la corrida guardada.

---

## 📜 12. Licencia, Ética Forense y Responsabilidad Profesional

### Licencia Apache 2.0
Open Legal Chile está licenciado bajo la **Licencia Apache 2.0** ([`LICENSE`](LICENSE)). Permite el uso libre, estudio, modificación y redistribución tanto en ámbitos académicos como profesionales y comerciales.

### Compuerta de Validación Profesional Obligatoria
> ⚖️ **Aviso Forense y Deontológico:** Open Legal Chile es una infraestructura de asistencia técnica, investigación y docencia. Todo borrador, escrito, dictamen o análisis producido mediante inteligencia artificial debe ser obligatoriamente revisado y refrendado por un abogado habilitado para el ejercicio de la profesión antes de su firma, patrocinio o ingreso formal en la Oficina Judicial Virtual (OJV) o sede administrativa.

---

## 🎓 13. Formación Ejecutiva, Consultoría «Llave en Mano» On-Premise y Alianzas Institucionales

El núcleo de **Open Legal Chile** (código fuente bajo licencia Apache 2.0, las 114 herramientas MCP, las 3 MCP Apps `ui://`, los motores neuronales locales, los 24 agentes autónomos, las 26 skills jurídicas y el dataset público en Hugging Face) es y seguirá siendo **100 % abierto, gratuito y soberano**. Para estudios jurídicos, gerencias legales, reparticiones públicas y facultades de Derecho que requieren capacitación especializada o despliegues corporativos privados, ofrecemos tres líneas de colaboración directa:

### 🏛️ Propuesta 1 — Charlas Magistrales, Bootcamps Prácticos y Capacitación In-Company / SENCE / Académica
Programas de formación ejecutiva y talleres prácticos (*hands-on*) dirigidos a socios y asociados de estudios jurídicos, fiscalías corporativas, departamentos jurídicos del Estado, colegios de abogados y programas de postgrado:
* **Módulo I — Arquitectura de IA Jurídica Soberana y Prevención de Alucinaciones:** Operación de `consulta_maestra`, triangulación de tres pilares (BCN + Doctrina Canónica + PJUD/CGR/DT) y citación forense verificable.
* **Módulo II — Litigación Digital OJV y Auditoría Contradictoria (*Elephant-Goldfish*):** Redacción automatizada de demandas, recursos de protección (Acta N.° 94-2015), cuantificación con el Baremo Estadístico de Daño Moral PJUD en UF/CLP y auditoría adversarial previa al ingreso judicial.
* **Módulo III — Ingeniería de Grafos (`LegalGraphify`) y Despliegue de Harnesses:** Configuración avanzada de Google Antigravity, Claude Code, Cursor y flujos con Google Workspace MCP sin filtración de secreto profesional.

### 🛡️ Propuesta 2 — Consultoría «Llave en Mano» y Despliegue Privado On-Premise (*Zero Data Leak*)
Implementación de infraestructura de IA jurídica soberana dentro de los servidores privados, nube privada virtual (VPC) o estaciones de trabajo de su estudio jurídico o institución:
* **Ingesta Privada de Precedentes Propios:** Indexación local con Okapi BM25F, SQLite FTS5 y subgrafos `LegalGraphify` (con *Personalized PageRank*) sobre los contratos históricos, informes en derecho, matrices de riesgo y escritos propios del estudio, 100 % aislados de internet.
* **Adaptación de Plantillas Forenses y Reglas de Estilo:** Personalización de `generar_documento` (.docx editable con citas a pie de página), membretes corporativos, cláusulas tipo y flujos de validación interna.
* **Integración con Modelos Locales (Ollama / vLLM) o Corporativos:** Operación con secreto profesional absoluto conforme al Código de Ética Profesional y a la Ley N.° 21.719 de Protección de Datos Personales.

### 🤝 Propuesta 4 — Alianzas Universitarias, Clínicas Jurídicas, Fondos de Bien Público Digital y Patrocinios
Convenios de cooperación académica e institucional para expandir el acceso a la justicia y la formación clínica en Chile:
* **Laboratorios de IA y Simulador Socrático de Examen de Grado:** Implementación en facultades de Derecho y clínicas jurídicas (CAJ) para entrenamiento socrático con rúbricas canónicas y traducción automatizada a Lenguaje Claro.
* **Co-investigación y Publicación de Corpus Abiertos:** Digitalización y normalización RAE/ASALE de revistas jurídicas, compendios jurisprudenciales y archivos históricos hacia Hugging Face.
* **Patrocinios Institucionales (*Sponsorships*) y Proyectos de I+D:** Postulación conjunta a fondos de innovación pública, ANID y programas internacionales de bienes públicos digitales.

> 📬 **Contacto Directo (Charlas, Capacitaciones, Consultoría On-Premise y Alianzas):**
> **Pablo Benavides Jorquera** — Autor y Director de *Open Legal Chile*
> Correo electrónico: **[pablobenavidesjorquera@gmail.com](mailto:pablobenavidesjorquera@gmail.com)**
> Web oficial: [https://elpabloultron.github.io/open-legal-chile/](https://elpabloultron.github.io/open-legal-chile/)

---

## 🌱 14. Cómo Contribuir

Las contribuciones académicas y técnicas de estudiantes, docentes y abogados son bienvenidas:

1. Revisa la [Guía de Contribución](CONTRIBUTING.md) y el [Código de Conducta](CODE_OF_CONDUCT.md).
2. Abre un **issue** o envía un **Pull Request** con nuevas fichas doctrinales o mejoras a los conectores.
3. Para sumar nuevas obras a la biblioteca dogmática, utiliza la herramienta [`scripts/doctrina_parser.py`](scripts/doctrina_parser.py) siguiendo el estándar de compresión de tokens.

---

<p align="center">
  <em>Desarrollado con vocación pública y rigor dogmático para la comunidad jurídica de la República de Chile.</em>
</p>

## Citas y formato de entrega

- **Documentos** — informe en derecho, análisis, memorándum, escrito, minuta, dossier: se entregan en
  **Word (.docx), no en PDF**, para que se puedan modificar; las citas van **a pie de página**,
  numeradas, con fuente · identificador · enlace.
- **Conversación**: la respuesta va primero y las citas van **al final**, después del texto.

Venga la fuente de donde venga —conectores del Estado (BCN, CGR, DT, SII, CMF, SMA, PJUD), doctrina
indexada, guías de la Academia Judicial o el corpus de Hugging Face—. Si no hay fuente identificable
se dice «sin fuente verificable», y un dato con varias fuentes se cita con todas.

```
---
Fuentes:
1. [BCN - Código del Trabajo, Art. 161] https://www.bcn.cl/leychile/...
2. [Academia Judicial — Guía para la conducción de la audiencia preparatoria laboral]
3. [Doctrina — Barros Bourie] doctrina/civil/...
```
