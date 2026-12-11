<div align="center">

# Ernesto Investing AI — Proyecto Final Integrado (Semana 15)

**Sistema web educativo de análisis bursátil, predicción multi-modelo, optimización de carteras y simulación de estrés con datos sintéticos (DataLab) y datos reales de Yahoo Finance actualizados automáticamente en GitHub Actions.**

[![Demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github)](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/)
[![QA](https://github.com/nolitoxdgaa/Ernesto-Investing-Ai-IHC-/actions/workflows/qa.yml/badge.svg)](https://github.com/nolitoxdgaa/Ernesto-Investing-Ai-IHC-/actions/workflows/qa.yml)
[![Datos](https://github.com/nolitoxdgaa/Ernesto-Investing-Ai-IHC-/actions/workflows/actualizar-datos.yml/badge.svg)](https://github.com/nolitoxdgaa/Ernesto-Investing-Ai-IHC-/actions/workflows/actualizar-datos.yml)
[![WCAG 2.2 AA](https://img.shields.io/badge/accesibilidad-WCAG%202.2%20AA-005a9c)](#accesibilidad-internacionalizaci%C3%B3n-y-pwa)
[![Licencia](https://img.shields.io/badge/licencia-CC%20BY%204.0-lightgrey)](LICENSE)

https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/

</div>

> **Aviso Educativo Permanente:** Proyecto académico del curso **Interacción Hombre-Computador (202W0606 · 2026-II · FISI-UNMSM)** a cargo del **Prof. Mg. Ing. Ernesto D. Cancho-Rodríguez, MBA (GWU)**. Todos los pronósticos, fronteras, escenarios de estrés y órdenes son **educativos y simulados**: no se conectan cuentas bancarias, no se ejecutan órdenes reales y nada constituye asesoría financiera ni recomendación de inversión.

---

## 📌 1. Evolución Propia y Trazabilidad del Proyecto

Este repositorio conserva la evolución continua de nuestro equipo desde la Semana 12 hasta el Proyecto Final de la Semana 15:
- **Semana 12–13 (`d8bd772` · tag `w14-antes`):** Integración inicial de 13 pantallas, accesibilidad WCAG 2.2 AA e internacionalización en 5 locales (`es-PE`, `en-US`, `ar-EG` RTL, `ja-JP`, `qu-PE`).
- **Semana 14 (`8de8dbb` · tags `w14-despues` / `w15-antes`):** Modelo conceptual explícito (glosario unificado *«Regresión a 30 sesiones»*), arquitectura web-first con `History API`, optimización anti-CLS (`≤ 0,05`), aceleradores accesibles (`Ctrl+K`, `Ctrl+Z`, `Shift+F10`) y PWA offline (`sw.js`).
- **Semana 15 (Proyecto Final):** Integración de **modo dual de datos (`DataLab` vs. `Reales · Yahoo`)**, pipeline automatizado en la nube (`pipeline/` + `.github/workflows/actualizar-datos.yml`), aseguramiento continuo de calidad (`.github/workflows/qa.yml`), mejoras de usabilidad/prevención de errores medidas antes y después (**Líneas A y B**) y el **Módulo Nuevo #18: Simulador de Estrés y Correlación (`estres.html` · Línea C)**.

---

## 🔄 2. Los Dos Modos de Datos: `DataLab` y `Reales · Yahoo`

El selector superior de la barra global (y el parámetro URL `?modo=real`) alterna en vivo entre ambas fuentes bajo el mismo contrato JSON (`docs/CONTRATO_DATOS.md`):

| Modo | Naturaleza de los Datos | Carpeta | Uso Principal |
|:-----|:------------------------|:--------|:--------------|
| **🧪 DataLab** (por defecto) | Escenario sintético inmutable precargado para laboratorio, anclado al `2026-11-11` (`data/` no se modifica). | `data/` (13 JSON) | Pruebas reproducibles y comparación determinista. |
| **📡 Reales · Yahoo** (`?modo=real`) | Precios ajustados reales descargados de Yahoo Finance (`yfinance`) al último cierre hábil de NYSE y 36 modelos entrenados en Python. | `data_real/` (14 JSON + `cortes/` + `precios/`) | Operación real actualizada automáticamente sin servidor propio. |

### ¿Qué se ejecuta dónde? (Modelo Conceptual Sin Servidor)

| Componente | Dónde se ejecuta | Qué calcula o procesa |
|:-----------|:-----------------|:----------------------|
| **Pipeline Python (`pipeline/`)** | **GitHub Actions** (lun–vie `22:15 UTC`, dom `06:00 UTC` y manual) | Descarga OHLCV de Yahoo Finance, construye variables causales con embargo de 30 sesiones, entrena **36 modelos** (18 clasificadores + 18 regresores en scikit-learn, XGBoost, LightGBM y PyTorch), optimiza carteras (`cvxpy` + `pymoo`), ejecuta backtesting walk-forward, genera escenarios de estrés (`14_estres_y_correlacion.json`) y valida el contrato (`tools/validar_contrato.py`) antes de publicar en `data_real/`. |
| **Contrato JSON (`data/`, `data_real/`)** | **Repositorio / GitHub Pages** | Almacena resultados precalculados y validados (presupuesto `< 15 MB`). |
| **Interfaz Web (`HTML + CSS + JS`)** | **Navegador de la persona usuaria** | **No entrena modelos en el navegador:** lee los JSON publicados, gestiona el estado en la URL (`History API`), aplica formatos `Intl` e idiomas RTL/LTR y persiste en `localStorage` únicamente la lista de seguimiento, alertas, decisiones y órdenes simuladas. |

---

## 🖥️ 3. Las 18 Pantallas del Sistema y Enlaces Directos

Base desplegada: **https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/**

| Bloque | Pantalla | Descripción | Enlace Directo de Prueba |
|:-------|:---------|:------------|:-------------------------|
| **Mercado** | `index.html` | Panel de mercado, velas OHLCV y universo de 26 activos | [Abrir en modo real](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/index.html?modo=real) |
| **Mercado** | `activo.html` | Detalle por símbolo, métricas, consenso y proyección | [`activo.html?modo=real&t=NVDA`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/activo.html?modo=real&t=NVDA) |
| **Mercado** | `comparador.html` | Comparador Base 100 (30/60/120 sesiones) y correlación par-a-par | [`comparador.html?modo=real&activos=NVDA,MSFT,BVN,SPY&periodo=60`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/comparador.html?modo=real&activos=NVDA,MSFT,BVN,SPY&periodo=60) |
| **Vigilancia** | `watchlist.html` | Lista de seguimiento, arrastrar/botón accesible y CRUD de alertas | [`watchlist.html?modo=real`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/watchlist.html?modo=real) |
| **Modelos** | `recomendaciones.html` | Regla explícita derivada y filtro de señales en conflicto | [`recomendaciones.html?modo=real&estado=conflicto`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/recomendaciones.html?modo=real&estado=conflicto) |
| **Modelos** | `clasificacion.html` | Mapa de calor binario estricto (`▲ SUBE` / `▼ BAJA`) de 18 modelos | [`clasificacion.html?modo=real&t=AAPL`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/clasificacion.html?modo=real&t=AAPL) |
| **Modelos** | `regresion.html` | Regresión a 30 sesiones con mediana, banda p10–p90 y cono | [`regresion.html?modo=real&t=SPY`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/regresion.html?modo=real&t=SPY) |
| **Cartera** | `optimizador.html` | Frontera de Markowitz y frentes multiobjetivo NSGA-II / NSGA-III | [`optimizador.html?modo=real`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/optimizador.html?modo=real) |
| **Cartera** | `portafolios.html` | Carteras Conservador, Moderado y Agresivo con justificación | [`portafolios.html?modo=real&nivel=Moderado`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/portafolios.html?modo=real&nivel=Moderado) |
| **Cartera** | `backtesting.html` | Evaluación walk-forward frente a `SPY`, `QQQ`, `EPU` y `1/N` | [`backtesting.html?modo=real`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/backtesting.html?modo=real) |
| **Cartera (Nuevo W15)** | **`estres.html`** | **Simulador de estrés paramétrico y matriz de correlación** | [`estres.html?modo=real&cartera=Moderado&esc=choque_tecnologico`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/estres.html?modo=real&cartera=Moderado&esc=choque_tecnologico) |
| **Operación** | `trading.html` | Órdenes simuladas con diálogo de vista previa/confirmación y `Ctrl+Z` | [`trading.html?modo=real&t=NVDA`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/trading.html?modo=real&t=NVDA) |
| **Operación** | `ordenes.html` | Historial filtrable en hora local y exportación CSV | [`ordenes.html`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/ordenes.html) |
| **Operación** | `leaderboard.html` | Liga ficticia comparada con el portafolio simulado local | [`leaderboard.html?modo=real`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/leaderboard.html?modo=real) |
| **Cuenta** | `perfil.html`, `configuracion.html`, `ayuda.html`, `acercade.html` | Perfil, idioma/huso/tema, vaciado transparente de `localStorage`, glosario y créditos | [`index.html?lang=ar-EG`](https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/index.html?lang=ar-EG) |

---

## 👥 4. Integrantes del Equipo

| N° | Apellidos y Nombres | Alias / GitHub | Rol en el Proyecto Final |
|:--:|:--------------------|:---------------|:-------------------------|
| 1 | Cordova Guerra, Josue Rodrigo | @nolitoxdgaa | Arquitectura Web, CI/CD GitHub Actions & Módulo de Estrés |
| 2 | Tapia Urbina, Juan Martín| @marjpw | Prototipado Figma Make, Evaluación Heurística & Demo |
| 3 | Cavero Jumenez, Omar Stefano| @JohnDoe0902 | Módulos Predictivos, Accesibilidad WCAG 2.2 AA & i18n |
| 4 | Reyes Reyes, Johan Smith | @Johan-R166 | Modulos predictivos, Accesibilidad WCAG 2.2 AA & i18n |
| 5 | Ventura Enciso, Alan Jesús | @OneMore24 | Módulos de Cartera, Trading Simulado & Mediciones |
| 6 | Facundo Vargas, Luis Fernando | @luis.facundo@unmsm.edu.pe |Trading Simulado & Mediciones|
| 7 | Lopez Huaccachi, Yandira Deisy | @yandiralopezh@gmail.com | Informe Final, Presentación PPT & Coordinación de Video |
| 8 | Gutiérrez Flores, Luis Alessandro | @Luis Samm| Informe, PPT y Video |

---

## 💻 5. Ejecución Local y Suite de Pruebas (QA)

```bash
# 1. Clonar y levantar servidor estático local
git clone https://github.com/nolitoxdgaa/Ernesto-Investing-Ai-IHC-.git
cd Ernesto-Investing-Ai-IHC-
python -m http.server 8000
# Abrir http://127.0.0.1:8000/index.html o http://127.0.0.1:8000/index.html?modo=real

# 2. Ejecutar las mismas verificaciones del workflow QA (.github/workflows/qa.yml)
node --test "tests/unit/*.test.mjs"
python test_integration.py
python tools/validar_contrato.py data --modo profesor
python tools/validar_contrato.py data_real --modo real
python -m unittest discover -s tests/datos -p "test_*.py" -v
```

---

## 📄 6. Créditos, Atribución y Licencia (CC BY 4.0)

- **Material base, contrato de datos, pipeline base de referencia (`mbaernestocr-tech/w14-investing-ai-linea-base`) y 13 conjuntos sintéticos DataLab:** © 2026 Prof. Mg. Ing. Ernesto D. Cancho-Rodríguez (FISI-UNMSM), distribuido bajo licencia [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE), con reconocimiento al sistema base desarrollado en el curso junto al Equipo A (`JosMart04/EquipoA_ErnestoInvestingAI`).
- **Datos de mercado en `data_real/`:** obtenidos con fines exclusivamente educativos mediante `yfinance` a partir de Yahoo Finance (proyecto independiente no afiliado a Yahoo Inc.); excluidos de la licencia CC BY 4.0.
- **Declaración de IA:** el uso de herramientas de IA generativa y los prompts literales ESLBHP de las Semanas 13, 14 y 15 se declaran íntegramente en [PROMPTS_USADOS.md](PROMPTS_USADOS.md).
