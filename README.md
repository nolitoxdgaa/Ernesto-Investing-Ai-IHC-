# Ernesto Investing AI — Sistema Web Integrado (Semana 14: Modelo Conceptual, Web-First y PWA)

> **Interacción Hombre-Computador (202W0606) · Escuela de Ingeniería de Software · FISI · UNMSM · 2026-II**  
> Docente: Prof. Mg. Ing. Ernesto D. Cancho-Rodríguez, MBA (GWU)

---

## 📌 1. Descripción del Sistema y Punto de Partida (G.3)

**Ernesto Investing AI** es una plataforma web integrada para análisis bursátil educativo basada en datos sintéticos con patrones realistas (anclados al cierre del `2026-11-11`). En la **Semana 14**, el sistema evolucionó desde nuestra propia línea base de la Semana 13 (commit de partida declarado `d8bd772`, etiqueta `w14-antes`) para consolidar un **modelo conceptual explícito con glosario unificado**, **comportamiento web genuino (URLs compartibles + History API)**, **estabilidad visual medida (CLS ≤ 0,10)**, **aceleradores de escritorio inclusivos** y **capacidad PWA instalable con aviso de corte sin conexión**.

### Arquitectura de Información: 17 Pantallas en 6 Bloques (G.4)
1. **Mercado:**
   - `index.html` (*Panel de mercado*): visión general, tarjetas SPY/QQQ/EPU, gráfico de velas OHLCV de 120 sesiones y tabla filtrable de los 26 activos (`?t=NVDA&g=...`).
   - `activo.html` (*Detalle de activo*): vista dedicada por símbolo (`?t=NVDA&r=120`) con velas + volumen, métricas de riesgo, consenso de clasificación, proyección a 30 sesiones y acciones rápidas (seguir, comparar, simular orden).
   - `comparador.html` (*Comparador de activos*): comparación simultánea de 2 a 4 activos en Base 100 (`?activos=NVDA,MSFT,SPY`), presets rápidos y tabla cruzada de señales.
2. **Vigilancia:**
   - `watchlist.html` (*Lista de seguimiento*): seguimiento de activos con minigráficos de 60 sesiones, arrastrar y soltar con alternativa de botón accesible (WCAG 2.5.7), CRUD completo de alertas de precio/variación (alta, edición, pausa, baja) y **Deshacer (`Ctrl+Z`)**.
3. **Modelos y señales:**
   - `recomendaciones.html` (*Recomendaciones*): regla explícita de derivación sobre Clasificación + Regresión a 30 sesiones, resaltado de **señales en conflicto** (`?estado=conflicto`) y flujo de aceptar/descartar con Deshacer.
   - `clasificacion.html` (*Clasificación binaria*): mapa de calor 26 activos × 18 modelos estrictamente binario (`▲ SUBE` / `▼ BAJA`) con URL compartible (`?t=AAPL&fam=ML`).
   - `regresion.html` (*Regresión a 30 sesiones*): proyección a 30 sesiones bursátiles con mediana del ensamble, banda `p10–p90`, cono de volatilidad y tabla accesible (`?t=SPY&fam=DL`).
4. **Cartera:**
   - `optimizador.html` (*Optimizador de portafolios*): frontera de Markowitz y frentes simulados NSGA-II / NSGA-III (`?univ=elegibles`).
   - `portafolios.html` (*Portafolios por riesgo*): carteras Conservador, Moderado y Agresivo con justificación por activo y carga directa a Trading (`?nivel=Moderado`).
   - `backtesting.html` (*Backtesting histórico*): evaluación walk-forward de 252 sesiones frente a `SPY`, `QQQ`, `EPU` e igual ponderado (`1/N`).
5. **Operación:**
   - `trading.html` (*Trading simulado*): formulario validado de compra/venta simulada con efectivo disponible, NAV, etiqueta permanente `ENTORNO SIMULADO` y Deshacer (`Ctrl+Z`).
   - `ordenes.html` (*Historial de órdenes*): bitácora filtrable por tipo (`?lado=COMPRA`), exportación CSV, reversión de última orden y hora local según huso horario elegido.
   - `leaderboard.html` (*Ranking de la liga*): tabla comparativa de desempeño de la liga frente al portafolio simulado del usuario.
6. **Cuenta:**
   - `perfil.html` (*Perfil de inversionista*), `configuracion.html` (*Configuración* de idioma, huso horario, tema y gestión/vaciado transparente de `localStorage`), `ayuda.html` (*Centro de ayuda* con glosario único y tabla de atajos) y `acercade.html` (*Acerca de* con créditos y declaración ética).

---

## 🌐 2. Capacidades Web-First, Aceleradores, i18n y PWA (G.5 y G.6)

- **URL como estado y navegación nativa:** `history.pushState` / `replaceState` + `popstate` en más de 8 módulos; soporte completo de botones *Atrás/Adelante*, recarga `F5`, marcadores, migas de ubicación, `document.title` único por vista, traslado de foco al `<h1>` y manejo explícito de rutas inválidas (`activo.html?t=ZZZZ`, `404.html`).
- **Aceleradores sin exclusión (G.5.4):**
  - `Ctrl+K` o `/` (y botón visible **🔍 Buscar**): paleta global de comandos y activos.
  - Clic derecho o `Shift+F10` sobre cualquier fila con activo: menú contextual accesible.
  - Tecla `S`: seguir o quitar activo de la Lista de seguimiento.
  - `Ctrl+Z` (y botón visible **Deshacer** en aviso emergente): revierte alta/baja en lista, alertas, recomendaciones y órdenes simuladas.
  - Ningún atajo nativo del navegador (`Ctrl+T`, `Ctrl+W`, `Ctrl+L`, `Ctrl+R`, `F5`) es interceptado.
- **Internacionalización mantenida (G.6):** `es-PE`, `en-US`, `ar-EG` (`dir="rtl"` con propiedades lógicas CSS), `ja-JP` (borrador) y `qu-PE` (borrador), formatos `Intl` sin alterar montos en USD y selector de huso horario (`America/Lima`, `America/New_York`, `UTC`, `Asia/Tokyo`).
- **PWA instalable (G.5.5):** `manifest.webmanifest`, íconos `192×192` y `512×512`, ECharts 5.5.1 servido localmente (`js/vendor/echarts.min.js`) y `sw.js` que precachea las 17 pantallas y los 13 JSON sintéticos, mostrando una franja explícita sin conexión con la fecha de corte `2026-11-11`.

---

## 🔗 3. Enlaces y Trazabilidad de Commits

- **Sistema Desplegado (GitHub Pages):** https://nolitoxdgaa.github.io/Ernesto-Investing-Ai-IHC-/
- **Repositorio de Código:** https://github.com/nolitoxdgaa/Ernesto-Investing-Ai-IHC-
- **Commit de partida Semana 14 (`w14-antes`):** `d8bd772`
- **Prototipo previo en Figma:** https://tame-wifi-31309741.figma.site

---

## 👥 4. Integrantes del Equipo

| N° | Apellidos y Nombres | Alias / Usuario GitHub | Rol Principal |
|:--:|:--------------------|:-----------------------|:--------------|
| 1  | Cordova Guerra, Josue Rodrigo | @nolitoxdgaa | Líder Técnico, Arquitectura Web & Modelo Conceptual |
| 2  | [Integrante 2] | @[usuario-github] | Diseño de Interacción, Glosario & Módulos de Mercado |
| 3  | [Integrante 3] | @[usuario-github] | Módulos Predictivos, Recomendaciones & Accesibilidad |
| 4  | [Integrante 4] | @[usuario-github] | Módulos de Cartera, Trading Simulado & Historial |
| 5  | [Integrante 5] | @[usuario-github] | Mediciones Web Vitals, Auditoría & Documentación |

---

## 💻 5. Ejecución Local y Verificación

```bash
# 1. Clonar el repositorio
git clone https://github.com/nolitoxdgaa/Ernesto-Investing-Ai-IHC-.git
cd Ernesto-Investing-Ai-IHC-

# 2. Levantar servidor HTTP estático (requerido por fetch() y Service Worker)
python -m http.server 8000

# 3. Abrir en el navegador
# http://127.0.0.1:8000/index.html

# 4. Ejecutar pruebas automáticas de integración (17 HTML + 13 JSON)
python test_integration.py
```

---

## 📄 6. Créditos, Licencia y Veracidad (G.10)

- **Material base y 13 conjuntos de datos sintéticos:** © 2026 Prof. Mg. Ing. Ernesto D. Cancho-Rodríguez (FISI-UNMSM), bajo licencia [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE).
- **Referencia documental de contraste (G.3):** se consultó como referencia de alcance funcional el repositorio del Equipo A (`JosMart04/EquipoA_ErnestoInvestingAI`, commit `5619db6`, CC BY 4.0), desarrollando código e interfaz propios sobre nuestra base (`d8bd772`).
- **Aviso ético:** todos los precios (anclados al cierre `2026-11-11`), pronósticos, probabilidades, frentes multiobjetivo y órdenes son **sintéticos y simulados** con fines exclusivamente educativos; nada constituye asesoría financiera ni recomendación real de inversión.
