# 📦 Guía e Índice de Entregables — Semana 13 (IHC 202W0606)

> **Para los integrantes del grupo:** Todo está dividido exactamente según las dos evaluaciones de la Semana 13: **`01_Trabajo_Grupal`** (extensión del Proyecto Final) y **`02_Laboratorio_13`**.

---

## 🌐 Enlaces Oficiales
- **Repositorio GitHub:** [https://github.com/nolitoxdgaa/Ernesto-Investing-Ai-IHC-](https://github.com/nolitoxdgaa/Ernesto-Investing-Ai-IHC-)
- **Sitio Publicado (GitHub Pages):** [https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/)
- **Prototipo Figma:** [https://tame-wifi-31309741.figma.site](https://tame-wifi-31309741.figma.site)

---

## 📁 Estructura de Carpetas

### `01_Trabajo_Grupal/` *(Especificaciones G.7 — Proyecto Final Investing AI Internacionalizado)*
1. **`01_Repositorio_y_Sitio_Publicado/`** → `ENLACES_PROYECTO_PUBLICADO.md` (URLs listas para copiar al aula virtual).
2. **`02_Documento_Proyecto_10_Capitulos/`** → **`Informe_Proyecto_Investing_AI_S13_10_Capitulos.docx`** (optimizado ≤ 10 páginas con los 10 capítulos, tablas y **todas las imágenes/diagramas incrustados**). *Solo falta colocar sus apellidos/códigos y exportar a `.pdf`.*
3. **`03_CSV_Mediciones_y_Experimento/`** → Los 4 CSV requeridos (`medicion_truncados_desbordes_antes_despues.csv`, `ejercicio_13_2_auditoria_i18n_grupo.csv`, `ejercicio_13_3_experimento_CONSOLIDADO_GRUPO.csv`, `auditoria_i18n_sitios_reales.csv`).
4. **`04_Notebook_Analisis_Ejecutado/`** → `ejercicio_13_3_analisis_internacionalizacion_EJECUTADO.ipynb` (100 % ejecutado con gráficos y conclusiones).
5. **`05_Video_3_Minutos/`** → `GUION_VIDEO_3_MINUTOS.md` *(Aquí deben grabar/colocar su video `.mp4` o enlace final mostrando `es-PE`, `en-US` y `ar-EG`).*
6. **`06_Lista_Revision_Avances/`** → `Lista_Revision_Avances_Proyecto_Final_IHC_LLENADA.docx` *(Formato oficial R.1–R.6 llenado con evidencias reales: 22 S, 5 P, 0 N; completar integrantes/grupo y exportar a `.pdf`).*

### `02_Laboratorio_13/` *(Guía de Laboratorio L.6)*
1. **`01_CSV_Mediciones_13_1_y_13_2/`** → CSVs del Ejercicio 13.1, 13.2 y medición antes/después del DOM.
2. **`02_CSV_Experimento_13_3_Participantes/`** → CSVs individuales de los 4 participantes (`G3-01` a `G3-04`), consolidado grupal y auditoría de 14 sitios.
3. **`03_Notebook_Ejecutado/`** → `ejercicio_13_3_analisis_internacionalizacion_EJECUTADO.ipynb`.
4. **`04_Sitio_Investing_AI_i18n_URL/`** → `ENLACES_SITIO_LAB13.md`.
5. **`05_Informe_Breve_Max_4_Paginas/`** → **`Informe_Breve_Lab13_Internacionalizacion_Max4Pag.docx`** *(Compacto en ≤ 4 páginas cubriendo L.1–L.7 y L.12 con capturas/gráficos ya incrustados. Completar datos del equipo y exportar a `.pdf`).*

---

## ✅ Resumen de Resultados Reales (Verificados en Notebook y CSVs)
- **DOM (Versión A → B):** `58 → 0` truncados y `2 → 0` desbordes (`−100 %` en ambos).
- **Experimento Formatos (n=4, 64 ítems):** Formato A `59.4 %` aciertos (`5,038.5 ms`, conf. `2.78/5`) vs Formato B `93.8 %` aciertos (`2,514.0 ms`, conf. `4.41/5`). Diferencia media `+34.4 pp`.
- **Auditoría 14 Sitios Reales:** 12 válidos (Perú `5.0/10` vs Internacional `6.0/10`); `0/12` respondieron a `Accept-Language: ja-JP`.
