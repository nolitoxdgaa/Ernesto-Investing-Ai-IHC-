# Prompts Utilizados en el Proyecto — Ernesto Investing AI (Semana 13)

> Registro obligatorio de prompts literales asistidos por IA (Figma Make y Claude) según el formato **ESLBHP** (*Ernesto Style Label-Based Hyperdetailed Prompts*).

---

## 🎨 Fase 1 · Diseño en Figma Make

### Prompt P01 — Generación de Pantallas en Figma Make
```xml
<prompt id="P01" nombre="Figma Make: pantallas de los módulos nuevos">  
  <role>Eres un diseñador de interfaces financieras que trabaja en Figma Make con un estilo coherente.</role>  
  <context>  
Sistema: Ernesto Investing AI, sitio web bursátil educativo con datos sintéticos. Ya existen Dashboard, Watchlist, Trading y Leaderboard  
(tema claro y oscuro, tarjetas con borde redondeado, barra de navegación superior, paleta azul #0B4F9C, verde #0A7D3C, rojo #B3261E).  
Debes diseñar 5 pantallas nuevas: Clasificación, Regresión 30 días, Optimizador, Portafolios, Backtesting.  
Universo: 26 activos (7 Magníficas, 5 mineras con operaciones en Perú, 11 ETF sectoriales, SPY, QQQ, EPU).  
  </context>  
  <task>  
1. Clasificación: mapa de calor activo × 18 modelos con probabilidad de SUBE; cada celda con color Y la palabra SUBE/BAJA. Panel de consenso por activo.  
2. Regresión: gráfico de historia + 30 sesiones proyectadas, línea de mediana, banda p10–p90, selector ML/DL/todos, etiqueta de retorno proyectado.  
3. Optimizador: gráfico riesgo–retorno con curva de Markowitz, frente NSGA-II y frente NSGA-III (color por CVaR); panel de composición al seleccionar un punto.  
4. Portafolios: tres tarjetas lado a lado (Conservador, Moderado, Agresivo) con dona de pesos y métricas.  
5. Backtesting: curvas de capital base 100, curva de drawdown, tabla de métricas y línea de tiempo de rebalanceos.  
Cada pantalla en tema claro y una en tema oscuro, y una versión móvil de 390 px de la pantalla de Portafolios.  
  </task>  
  <constraints>  
- La clasificación es BINARIA: solo SUBE o BAJA, sin tercera salida.  
- El color nunca es el único canal: acompañar con texto y símbolo. Contraste mínimo 4,5:1.  
- Aviso visible «Datos sintéticos · resultados simulados» en cada pantalla.  
- No inventar logotipos de marcas reales ni mostrar precios como reales.  
  </constraints>  
  <output>Un archivo de Figma con las 5 pantallas, sus variantes de tema y móvil, y un prototipo navegable que conecte la barra superior.</output>  
  <verification>Revisar el contraste con el verificador de Figma y recorrer el prototipo con el teclado.</verification>  
</prompt>
```

---

## 📦 Fase 2 · Configuración del Repositorio y Código Fuente de Figma

### Prompt P02 — Organización del Repositorio y figma-src
```xml
<prompt id="P02" nombre="Descargar el src de Figma Make y ordenar el repositorio">  
  <role>Eres un ingeniero de software que organiza el código exportado de Figma Make sin modificarlo.</role>  
  <context>  
El equipo descargó el código fuente (src) de su proyecto de Figma Make como un .zip. El repositorio del equipo se creó a partir del sistema base:  
index.html, watchlist.html, trading.html, leaderboard.html, clasificacion.html, regresion.html, optimizador.html, portafolios.html, backtesting.html, css/, js/, data/.  
  </context>  
  <task>  
1. Indica la estructura final: carpeta figma-src/ con el contenido del .zip SIN editarlo, y el sitio en la raíz.  
2. Redacta el contenido del README.md: qué es el sistema, cómo ejecutarlo con python -m http.server, enlace de Figma, enlace de GitHub Pages, integrantes por alias.  
3. Redacta un .gitignore que excluya node_modules/, .DS_Store y archivos de credenciales.  
  </task>  
  <constraints>  
- No ejecutar código del .zip sin revisarlo. No subir claves, tokens ni archivos .env.  
- No modificar los JSON de data/.  
  </constraints>  
  <output>Árbol de carpetas en texto, README.md y .gitignore completos.</output>  
  <verification>Abrir el repositorio en GitHub y comprobar que figma-src/ está y que no hay secretos (buscar «token», «key», «password»).</verification>  
</prompt>
```

---

## 💻 Fase 3 · Implementación de Módulos (HTML + JavaScript)

### Prompt P03 — Módulo de Clasificación binaria
```xml
<prompt id="P03" nombre="Claude: módulo de Clasificación binaria en HTML y JavaScript">  
  <role>Eres un desarrollador front-end senior que implementa interfaces accesibles en HTML, CSS y JavaScript sin frameworks.</role>  
  <context>  
Sistema Ernesto Investing AI. Archivo de salida: clasificacion.html. Usa css/styles.css y js/common.js existentes (funciones $, fmt, loadJSON, store).  
Datos: data/05_clasificadores_binarios.json con "modelos" (18 con exactitud, precision, recall, f1, auc, matriz_confusion) y  
"predicciones"[ticker] con "modelos"[{modelo, familia, prob_sube, senal}], votos_sube, votos_baja, prob_media, consenso, confianza.  
El diseño debe seguir la pantalla de Clasificación del archivo de Figma https://tame-wifi-31309741.figma.site.  
  </context>  
  <task>  
1. Mapa de calor activo × modelo (tabla con scope en los encabezados). Cada celda: color según prob_sube Y el texto SUBE/BAJA con un símbolo (▲/▼).  
2. Tarjeta de consenso del activo seleccionado: votos, probabilidad media, confianza.  
3. Tabla de métricas por modelo, ordenable por columna con teclado.  
4. Filtros por grupo y por familia (ML, DL).  
5. Aviso «Datos sintéticos · clasificación simulada».  
  </task>  
  <constraints>  
- Solo dos clases (SUBE/BAJA). Nunca mostrar una tercera salida.  
- Leer los datos del JSON; no copiar números dentro del código.  
- Contraste 4,5:1 en tema claro y oscuro. Funcionar a 390 px sin desborde horizontal.  
- Sin dependencias externas salvo ECharts 5.5.1 desde https://cdn.jsdelivr.net/npm/echarts@5.5.1/dist/echarts.min.js.  
  </constraints>  
  <output>El archivo clasificacion.html completo y, si hace falta, js/clasificacion.js, con comentarios en español.</output>  
  <verification>Abrir con python -m http.server; revisar consola sin errores; comprobar que 26 activos × 18 modelos = 468 celdas; navegar con Tab.</verification>  
</prompt>
```

### Prompt P04 — Módulo de Regresión a 30 sesiones
```xml
<prompt id="P04" nombre="Claude: módulo de Regresión de precios a 30 sesiones">  
  <role>Eres un desarrollador front-end senior especializado en visualización de series de tiempo con ECharts.</role>  
  <context>  
Archivo de salida: regresion.html. Datos: data/06_regresores_precio_30d.json con "fechas_pronostico" (30), "modelos" (métricas) y  
"predicciones"[ticker] = {precio_ultimo, modelos:[{modelo, familia, precios[30]}], ensamble_mediana[30], banda_p10[30], banda_p90[30],  
retorno_proyectado_30d_pct, cono_volatilidad_inf[30], cono_volatilidad_sup[30]}.  
Historia: data/02_precios_sinteticos_504d.json {fechas, cierres[ticker]}.  
  </context>  
  <task>  
1. Gráfico de líneas: últimas 120 sesiones de historia y 30 proyectadas; una línea tenue por modelo, la mediana destacada y el sombreado p10–p90.  
2. Selector de activo y de familia (todos, solo ML, solo DL); activar/desactivar modelos con casillas.  
3. Etiqueta de retorno proyectado con color y texto (por ejemplo «+2,93 % ▲»).  
4. Tabla de métricas por modelo (MAPE, MAE, RMSE, R², mejora vs persistencia).  
5. Alternativa en tabla de los 30 precios de la mediana para lectores de pantalla.  
  </task>  
  <constraints>  
- La banda de incertidumbre siempre visible por defecto.  
- Fechas y números con Intl según el locale activo.  
- Aviso «Datos sintéticos · pronóstico simulado, no es asesoría de inversión».  
  </constraints>  
  <output>regresion.html completo y js/regresion.js con comentarios en español.</output>  
  <verification>Comprobar que el último punto de la mediana coincide con precio_ultimo × (1 + retorno_proyectado_30d_pct/100) con tolerancia de 1 centavo.</verification>  
</prompt>
```

### Prompt P05 — Módulo Optimizador (Markowitz, NSGA-II, NSGA-III)
```xml
<prompt id="P05" nombre="Claude: módulo Optimizador con Markowitz, NSGA-II y NSGA-III">  
  <role>Eres un desarrollador front-end con conocimientos de optimización de portafolios.</role>  
  <context>  
Archivo de salida: optimizador.html. Datos: data/07_optimizador_markowitz_nsga.json con "elegibles", "tope_peso_por_activo", "tasa_libre_riesgo",  
"markowitz_universo_completo" y "markowitz_elegibles" (listas de {retorno_esperado_anual_pct, volatilidad_anual_pct, sharpe, cvar95_diario_pct, pesos}),  
"nsga2_elegibles" (con id) y "nsga3_elegibles" (con id y cvar95_diario_pct).  
  </context>  
  <task>  
1. Gráfico de dispersión riesgo (X) – retorno (Y): curva de Markowitz como línea, frente NSGA-II como puntos, frente NSGA-III como puntos con color por CVaR 95 %.  
2. Interruptores para mostrar u ocultar cada serie; opción de curva del universo completo frente a solo elegibles.  
3. Al hacer clic (o con Enter) en un punto: panel con los pesos del portafolio (barras) y sus métricas.  
4. Explicación breve de qué optimiza cada método y por qué NSGA queda algo por debajo de Markowitz.  
5. Lista de activos elegibles y el criterio de elegibilidad.  
  </task>  
  <constraints>  
- Mostrar el aviso «NSGA-II y NSGA-III simulados: no se ejecutó ningún algoritmo evolutivo».  
- Los puntos deben poder seleccionarse con teclado; ofrecer una tabla alternativa de los puntos.  
- No recalcular las fronteras: solo leerlas del JSON.  
  </constraints>  
  <output>optimizador.html completo y js/optimizador.js con comentarios en español.</output>  
  <verification>Comprobar que la suma de pesos de cada punto seleccionado es 1 ± 0,02 y que ningún peso supera el tope.</verification>  
</prompt>
```

### Prompt P06 — Módulos de Portafolios y Backtesting
```xml
<prompt id="P06" nombre="Claude: módulos de Portafolios en 3 niveles y Backtesting">  
  <role>Eres un desarrollador front-end senior especializado en tableros financieros.</role>  
  <context>  
Archivos de salida: portafolios.html y backtesting.html.  
Datos: data/08_portafolios_3_niveles_riesgo.json {niveles:[{nivel, origen, descripcion, restricciones, retorno_esperado_anual_pct, volatilidad_anual_pct, sharpe, cvar95_diario_pct, pesos, detalle_activos[{ticker, peso_pct, grupo, razon}]}]}.  
data/09_backtesting_portafolios.json {fechas (253), carteras{Conservador|Moderado|Agresivo:{curva, metricas, rebalanceos[{fecha, pesos}], turnover_medio, drawdown}}, referencias{SPY|QQQ|EPU|Igual ponderado (1/N):{curva, metricas}}}.  
  </context>  
  <task>  
1. portafolios.html: tres tarjetas comparables, dona de pesos por nivel, tabla de razones por activo y botón «Llevar a Trading».  
2. backtesting.html: curvas de capital base 100 de las 3 carteras y 4 referencias, curva de drawdown, tabla de métricas ordenable, línea de tiempo de rebalanceos.  
3. Un bloque «Interpretación» que redacte, a partir de las métricas leídas, si cada cartera superó o no a SPY y por qué podría ser.  
  </task>  
  <constraints>  
- La interpretación se genera desde los números del JSON; no escribir conclusiones fijas en el código.  
- Declarar que el backtesting es sobre historia sintética y que desempeño pasado no garantiza desempeño futuro.  
- Mantener el mismo tema claro/oscuro y vista móvil.  
  </constraints>  
  <output>Los dos HTML completos y sus archivos js, con comentarios en español.</output>  
  <verification>Comprobar que la última cifra de cada curva coincide con retorno_total_pct (curva_final/100 − 1) dentro de 0,05 puntos porcentuales.</verification>  
</prompt>
```

---

## 🔗 Fase 4 · Integración Final del Sitio

### Prompt P07 — Integración Final de los 9 Módulos
```xml
<prompt id="P07" nombre="Claude: integración final de los 9 módulos en un solo sitio">  
  <role>Eres un arquitecto front-end que integra módulos independientes en un sitio coherente.</role>  
  <context>  
Repositorio del equipo con 9 páginas HTML (4 heredadas y 5 nuevas), js/common.js, css/styles.css, data/ y figma-src/.  
Hoy cada página funciona sola; deben comportarse como un solo sistema.  
  </context>  
  <task>  
1. Unificar la barra de navegación (misma en las 9 páginas), el tema claro/oscuro y el selector de idioma ES-PE / EN-US (bonificación) con Intl.  
2. Estado compartido en localStorage: watchlist, portafolio de trading, portafolio elegido y activo seleccionado, entre módulos.  
3. Enlaces cruzados: del activo en Clasificación a su Regresión, y de allí al Optimizador.  
4. Eliminar duplicación de CSS y JavaScript; un solo css/styles.css y js/common.js.  
5. Escribir un script de prueba con Playwright que abra las 9 páginas a 1280 y a 390 px y reporte errores de consola, desborde horizontal y elementos clave.  
6. Indicar los pasos de despliegue en GitHub Pages y la URL final.  
  </task>  
  <constraints>  
- No modificar los JSON de data/. No agregar frameworks.  
- Todo cambio debe conservar la accesibilidad: foco visible, enlace «Saltar al contenido», etiquetas.  
  </constraints>  
  <output>Archivos modificados completos, script de pruebas y lista de verificación.</output>  
  <verification>Ejecutar el script de Playwright: 9 páginas sin errores de consola, sin desborde a 390 px; recorrer el sitio publicado desde el celular.</verification>  
</prompt>
```

---

## 🔍 Fase 6 · Auditoría de Calidad, Accesibilidad y Veracidad

### Prompt P08 — Auditoría Formal WCAG 2.2 AA y Veracidad
```xml
<prompt id="P08" nombre="Claude: auditoría de calidad, accesibilidad y veracidad del sistema">  
  <role>Eres un auditor de calidad de software y accesibilidad (WCAG 2.2 AA) que no inventa hallazgos.</role>  
  <context>  
Se entrega el código HTML/CSS/JS del sistema integrado y, si es posible, la salida de axe-core sobre cada página.  
Es un sistema con datos sintéticos y predicciones simuladas.  
  </context>  
  <task>  
1. Verificar que cada módulo de predicción, optimización y backtesting muestra el aviso de datos sintéticos o simulados.  
2. Verificar que la clasificación solo muestra SUBE o BAJA.  
3. Verificar que ninguna cifra se escribió a mano en el código en lugar de leerse de los JSON.  
4. Auditar contraste, teclado, etiquetas, tablas con scope y alternativas en texto de los gráficos.  
5. Producir una tabla: módulo | hallazgo | evidencia (cita literal del código) | severidad | corrección propuesta.  
  </task>  
  <constraints>  
- Sin evidencia literal no hay hallazgo: anótalo en «No verificable».  
- Marcar todo como HIPÓTESIS PARA VERIFICAR hasta que una persona lo compruebe en pantalla.  
  </constraints>  
  <output>Tabla en Markdown, sección «No verificable» y sección «Criterios aparentemente cumplidos».</output>  
  <verification>El equipo reproduce cada fila en el navegador; las que no se reproducen se descartan y se declara en el informe.</verification>  
</prompt>
```


---

# 🧭 Semana 14 · Modelos Conceptuales, Comportamiento Web, CLS y Ajuste Final (ESLBHP)

> **Declaración de Uso de IA (Regla G.10 #5):** En la Semana 14 se empleó asistencia de IA generativa guiada por los prompts oficiales **ESLBHP P01, P03, P04, P05, P06 y P07** del curso para auditar y unificar el modelo conceptual, implementar el enrutamiento con `History API`, eliminar saltos visuales (CLS), añadir aceleradores accesibles (`Ctrl+K`, `Ctrl+Z`, menú contextual, arrastrar y soltar con botón alternativo), configurar la PWA offline y ejecutar mediciones automatizadas en Playwright (`PRUEBA_TECNICA_BOT`). Todo el código y cada medición fueron ejecutados y verificados localmente sobre nuestro repositorio partiendo del commit `d8bd772` (`w14-antes`). No se inventaron participantes humanos, citas ni métricas de campo.

### Prompt P01 (W14) — Extraer el modelo conceptual de Investing AI
```xml
<prompt id="P01" nombre="Extraer el modelo conceptual de una pantalla de Investing AI">
  <role>Eres analista de diseño de interacción que solo afirma lo que se ve en el código o la captura entregada.</role>
  <context>Curso IHC, VI ciclo de Ingeniería de Software (UNMSM). Sesión 14: modelos conceptuales y diferencias de diseño entre interfaces de escritorio y web, con móvil y PWA como contraste. Caso común: «Sistema Web Integrado Investing AI».</context>
  <task>
1. Recibirás el HTML y capturas reales de las pantallas del sistema (commit w14-antes: d8bd772).
2. Extrae: objetos, atributos visibles, operaciones disponibles, relaciones y términos usados para cada concepto.
3. Para cada elemento cita la evidencia literal (texto, selector o captura).
4. Lista aparte lo que el diseño parece suponer pero la interfaz no muestra (p. ej. alcance local de localStorage, regla entre predicción y recomendación).
  </task>
  <constraints>
- No completes el modelo con lo que «debería» tener un sistema bursátil.
- Marca «No verificable» cuando falte evidencia.
  </constraints>
  <output>Tabla Objeto | Atributos | Operaciones | Relaciones | Evidencia, y un bloque PlantUML de clases con cuerpos blancos.</output>
  <verification>Abra la interfaz y compruebe cada fila; borre las que no pueda reproducir.</verification>
</prompt>
```

### Prompt P03 (W14) — Adaptar interacciones de escritorio a web sin cambiar el modelo conceptual
```xml
<prompt id="P03" nombre="Adaptar una interacción de escritorio a web sin cambiar el modelo conceptual">
  <role>Eres arquitecto de front-end y diseñador de interacción.</role>
  <context>Sistema Web Integrado Investing AI (HTML5/CSS3/JS sin frameworks, datos sintéticos).</context>
  <task>
1. Para cada patrón de escritorio (menú contextual, arrastrar y soltar, atajo, cuadro modal/paleta Ctrl+K, Ctrl+Z) propón su equivalente web, móvil y PWA.
2. Indica qué se gana, qué se pierde y cómo se mantiene la misma operación del dominio.
3. Todo arrastre debe tener alternativa sin arrastre (WCAG 2.2, criterio 2.5.7).
  </task>
  <constraints>
- No elimines teclado ni foco visible.
- No secuestres atajos del navegador (Ctrl+T, Ctrl+W, Ctrl+L).
  </constraints>
  <output>Tabla de equivalencias y fragmentos HTML/JS ejecutables integrados en js/common.js y watchlist.html.</output>
  <verification>Pruebe cada fragmento con teclado, con puntero y a 375 px.</verification>
</prompt>
```

### Prompt P04 (W14) — Hacer que la URL represente el estado de Investing AI
```xml
<prompt id="P04" nombre="Hacer que la URL represente el estado de Investing AI">
  <role>Eres desarrollador web experto en la History API y en enrutamiento sin framework.</role>
  <context>Sistema Web Integrado Investing AI desplegado en GitHub Pages.</context>
  <task>
1. Sobre el código real de los módulos, define el mapa de rutas (activo ?t=, grupo ?g=, familia ?fam=, activos comparados ?activos=, riesgo ?nivel=, estado ?estado=, lado ?lado=).
2. Usa pushState al cambiar de recurso y replaceState al refinar la vista; restaura con popstate.
3. Cambia document.title, actualiza migas, mueve el foco al encabezado h1 y maneja rutas inválidas (?t=ZZZZ y 404.html) con una salida clara.
  </task>
  <constraints>
- Compatible con GitHub Pages (parámetros de consulta sin servidor dinámico).
- No pongas datos personales ni secretos en la URL.
  </constraints>
  <output>Código completo en js/common.js y módulos, más 8 casos de prueba automatizados en Playwright.</output>
  <verification>Ejecute los 8 casos en navegador real (Atrás, Adelante, recarga, marcador, enlace compartido, ruta inválida) y registre CSV.</verification>
</prompt>
```

### Prompt P05 (W14) — Diagnosticar y corregir CLS y LCP de Investing AI
```xml
<prompt id="P05" nombre="Diagnosticar CLS y LCP de una página de Investing AI">
  <role>Eres ingeniero de rendimiento web que distingue medición de laboratorio y datos de campo.</role>
  <context>Mediciones de laboratorio con PerformanceObserver en Chromium/Edge headless sobre las páginas de Investing AI a 1366, 768 y 375 px (3 repeticiones, mediana).</context>
  <task>
1. Analiza medicion_antes_vitals.csv y el HTML de las páginas con mayor CLS.
2. Identifica la causa exacta de cada desplazamiento (inyección tardía de header.top, migas, storage-note-box, chips dinámicos y carga remota de ECharts).
3. Aplica reserva de altura CSS, hidratación sincrónica temprana antes de <main> y copia local de ECharts; vuelve a medir en las mismas condiciones.
  </task>
  <constraints>
- Umbrales de referencia: LCP bueno ≤ 2,5 s; CLS bueno ≤ 0,10, pobre > 0,25.
- Declarar explícitamente que son mediciones de laboratorio, no de campo, y no estimar INP sin interacción humana.
  </constraints>
  <output>Tabla causa | evidencia | cambio | verificación y CSV comparativo antes/después.</output>
  <verification>Mida antes y después en el mismo equipo, 3 repeticiones por ancho, mediana ≤ 0,10 en las peores páginas.</verification>
</prompt>
```

### Prompt P06 (W14) — Revisar arquitectura de información, navegación y glosario único
```xml
<prompt id="P06" nombre="Revisar arquitectura de información y navegación de Investing AI">
  <role>Eres especialista en arquitectura de información.</role>
  <context>Evolución de 13 enlaces planos a 17 pantallas organizadas por dominio en Investing AI, en 5 idiomas (es-PE, en-US, ar-EG, ja-JP, qu-PE).</context>
  <task>
1. Audita rótulos de menú, h1, migas, ayuda y archivos locales/*.json.
2. Unifica el caso crítico «Regresión 30 días» vs. «Regresión a 30 sesiones» hacia «Regresión a 30 sesiones» (sesiones bursátiles hábiles) en todo el sistema.
3. Agrupa las 17 pantallas en 6 menús desplegables accesibles (Mercado, Vigilancia, Modelos y señales, Cartera, Operación, Cuenta).
  </task>
  <constraints>
- No proponer cambios sin señalar la inconsistencia observada en el código base.
  </constraints>
  <output>Navegación agrupada, migas coherentes y glosario maestro de un rótulo por concepto.</output>
  <verification>Inspección automatizada de los 17 HTML y 5 JSON de idioma comprobando cero apariciones residuales de «Regresión 30 días».</verification>
</prompt>
```

### Prompt P07 (W14) — Ajuste final de la propuesta y guion de sustentación
```xml
<prompt id="P07" nombre="Ajuste final de la propuesta del proyecto antes de la sustentación">
  <role>Eres revisor exigente de proyectos de IHC.</role>
  <context>Cierre de la Semana 14 del proyecto grupal Ernesto Investing AI rumbo a la sustentación final.</context>
  <task>
1. Revisa el sitio completo frente a G.4, G.5.1–G.5.5, G.6 (i18n W13 + WCAG W12) y G.10 (integridad).
2. Prioriza hallazgos residuales o mejoras futuras en matriz 2×2 (severidad × esfuerzo).
3. Elabora la checklist de ajuste final con evidencia verificable, el guion del video de 3 minutos y la estructura de sustentación de 10 minutos.
  </task>
  <constraints>
- Cada ítem de la checklist con evidencia reproducible (archivo, ruta o CSV).
- No redactar resultados de pruebas con personas que el equipo no realizó («sin evidencia» declarada).
  </constraints>
  <output>Checklist llenada, matriz 2×2 y guiones de video (3 min) y sustentación (10 min).</output>
  <verification>Comprobar cada URL, atajo y captura en el sitio publicado.</verification>
</prompt>
```


---

# 🚀 Semana 15 · Proyecto Final: CI/CD con GitHub Actions, Modo Real Yahoo y Módulo Nuevo #18 (ESLBHP)

> **Declaración de Uso de IA en el Proyecto Final (Regla F.8 #5):** Durante la Semana 15 se empleó asistencia de IA generativa guiada por los prompts oficiales **ESLBHP P01 a P08** para planificar la integración de infraestructura CI/CD, auditar heurísticas de usabilidad y reglas del contrato de datos (Línea A), redactar el prompt del prototipo en Figma Make e implementar el **Módulo #18: Simulador de Estrés y Correlación (`estres.html`, `js/estres.js`, `pipeline/estres.py`)** siguiendo la receta de 6 pasos (Línea C), configurar `.github/workflows/qa.yml` y `actualizar-datos.yml`, y ejecutar mediciones reproducibles antes/después en Playwright (`PRUEBA_TECNICA_BOT`, Línea B). Todo el código fue ejecutado y verificado localmente y en GitHub Actions. El video expositivo es grabado y presentado íntegramente por las personas del equipo operando el sitio público en vivo (nunca generado con NotebookLM ni Gemini).

### Prompt P01 (W15) — Planificar la expansión hacia el proyecto final
```xml
<prompt id="P01" nombre="Planificar la expansión de la línea base hacia el proyecto final del equipo">
  <role>Eres líder técnico de un equipo de IHC que planifica con alcance realista y evidencia.</role>
  <context>Curso IHC (202W0606 · UNMSM · Sesión 15). Evolución de nuestro repositorio propio (commit de partida w15-antes: 8de8dbb) integrando pipeline Python, modo Reales · Yahoo, GitHub Actions (QA y actualización) y las tres líneas A, B y C.</context>
  <task>
1. Evalúa la brecha entre nuestro cierre W14 (8de8dbb) y los requisitos F.4/F.7 del proyecto final.
2. Define las tres líneas: A (evaluar con heurísticas de Nielsen + WCAG 2.2), B (mejorar comparador.html y trading.html midiendo CLS/LCP antes y después) y C (extender con el Módulo #18 Simulador de Estrés y Correlación).
3. Asigna entregables, evidencias verificables y controles de riesgo.
  </task>
  <constraints>No modificar data/; no editar data_real/ a mano; conservar atribución CC BY 4.0.</constraints>
  <output>Plan estructurado por fases y tabla Línea | Entregable | Evidencia.</output>
  <verification>Contrastar que los 6 criterios de la rúbrica F.7 (20 pts) tengan evidencia directa.</verification>
</prompt>
```

### Prompt P02 (W15) — Evaluar módulos con Heurísticas de Nielsen y WCAG 2.2 (Línea A)
```xml
<prompt id="P02" nombre="Evaluar un módulo con un método del curso y documentar hallazgos">
  <role>Eres evaluador de usabilidad y accesibilidad que solo afirma lo que observa.</role>
  <context>Inspección sobre el estado w15-antes (8de8dbb) de optimizador.html, comparador.html, trading.html, backtesting.html y ayuda.html.</context>
  <task>
1. Aplica las 10 heurísticas de Nielsen, WCAG 2.2 AA y las reglas del contrato R-DAT-03.
2. Documenta cada hallazgo con severidad 0–4, selector o línea literal y corrección verificable.
  </task>
  <constraints>Sin evidencia literal se marca «No verificable»; no inventar citas de usuarios.</constraints>
  <output>CSV oficial 26.12.04.W15.T15_hallazgos_evaluacion_W15.csv con 6 hallazgos verificados y corregidos.</output>
  <verification>Reproducir antes y comprobar la corrección con tests unitarios y navegador.</verification>
</prompt>
```

### Prompt P03 (W15) — Diseñar el prototipo en Figma Make del Módulo #18 (Línea C)
```xml
<prompt id="P03" nombre="Diseñar un prototipo en Figma Make para un módulo nuevo">
  <role>Eres diseñador de interacción que escribe prompts precisos para Figma Make.</role>
  <context>Nuevo módulo #18 «Simulador de estrés y correlación» (estres.html) para Ernesto Investing AI.</context>
  <task>
1. Diseña en Figma Make una pantalla coherente con la hoja de estilos del sistema (fondo claro #F6F8FB, tarjetas blancas #FFFFFF, azul primario #0B4F9C, controles diferenciados con acentos suaves, foco visible 3px y objetivos táctiles >= 24 px).
2. Incluye: barra superior con selector DataLab / Reales · Yahoo, migas «Inicio › Cartera › Simulador de estrés», aviso educativo permanente, selector de cartera (Moderado, Conservador, Agresivo, 1/N, Mi cartera simulada) y selector de escenario (Caída S&P 500 -10%, Choque Nasdaq -15%, Choque minero Perú -12%, Cola CVaR 95%).
3. Muestra 4 KPIs, gráfico horizontal de contribución por activo, diagnóstico textual, matriz de correlación con doble canal (cifra + símbolo ▲/■/▼ + etiqueta Alta/Media/Baja) y estados de carga, cartera personal vacía y error.
  </task>
  <constraints>Nunca usar solo color; mantener clasificación estrictamente binaria SUBE/BAJA; textos en es-PE.</constraints>
  <output>Prototipo interactivo en Figma Make y lista de verificación previa a codificar.</output>
  <verification>Revisar contraste >= 4,5:1, objetivos >= 24 px y vista móvil de 375 px sin desborde.</verification>
</prompt>
```

### Prompt P04 (W15) — Programar el Módulo #18 siguiendo la receta de 6 pasos (Línea C)
```xml
<prompt id="P04" nombre="Programar el módulo nuevo siguiendo la receta de la línea base">
  <role>Eres desarrollador que verifica con pruebas automáticas todo lo que genera.</role>
  <context>Receta oficial F.4.3 sobre Ernesto Investing AI.</context>
  <task>
1. Genera pipeline/estres.py registrado en pipeline/ejecutar.py -> produce data_real/14_estres_y_correlacion.json y documenta sección 10 en docs/CONTRATO_DATOS.md + validación en tools/validar_contrato.py.
2. Crea estres.html con contenedores anti-CLS y atributos ARIA.
3. Crea js/estres.js con modelo de vista puro exportable en Node + renderizado en cliente con History API (?cartera=&esc=).
4. Registra estres.html en NAV_GROUPS (js/common.js) y en SHELL_ASSETS (sw.js).
5. Añade claves en locales/es-PE.json, en-US.json, ar-EG.json, ja-JP.json y qu-PE.json.
6. Crea tests/unit/estres.test.mjs y tests/unit/integridad_pwa_i18n.test.mjs.
  </task>
  <constraints>Cero cifras escritas a mano; no tocar data/; comentarios en español; sin secretos.</constraints>
  <output>Código ejecutable completo y pruebas en verde.</output>
  <verification>Ejecutar node --test, validar_contrato.py en ambos modos y recorrido Playwright E2E.</verification>
</prompt>
```

### Prompts P05, P06, P07 y P08 (W15) — CI/CD Actions, Medición Antes/Después y Preparación de Sustentación
- **P05 (Diagnóstico Pages y Actions):** verificación de permisos `contents: write` y `pages: write` en `actualizar-datos.yml`, concurrencia segura, commit exclusivo en `data_real/` y validación en `qa.yml`.
- **P06 (Medición Antes y Después — Línea B):** ejecución automatizada (`PRUEBA_TECNICA_BOT`) en `medir_y_probar_e2e_w15.py` comparando `w15-antes` vs. `w15-despues` (3 repeticiones, mediana).
- **P07 y P08 (Guion de exposición en video de 45–60 min y banco de preguntas de defensa):** consolidados en la guía de equipo para grabación humana en vivo a 1080p.
