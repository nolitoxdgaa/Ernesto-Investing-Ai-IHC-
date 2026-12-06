/* Módulo #18: Simulador de estrés y correlación — Ernesto Investing AI (Semana 15)
   Incluye modelo de vista puro (compatible con pruebas unitarias en Node) e interfaz interactiva con History API. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.EIAEstres = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const ESCENARIOS_DEF = [
    {
      id: "caida_mercado",
      nombre: "Caída general S&P 500 (SPY -10 %)",
      referencia: "SPY",
      choque_base_pct: -10.0,
      metodo: "Impacto lineal por Beta frente a SPY: -10 % × beta_SPY"
    },
    {
      id: "choque_tecnologico",
      nombre: "Corrección tecnológica Nasdaq (QQQ -15 %)",
      referencia: "QQQ",
      choque_base_pct: -15.0,
      metodo: "Transmisión por correlación y razón de volatilidades frente a QQQ"
    },
    {
      id: "estres_materias_primas",
      nombre: "Choque minero y emergentes Perú (EPU -12 %)",
      referencia: "EPU",
      choque_base_pct: -12.0,
      metodo: "Transmisión por correlación y razón de volatilidades frente a EPU"
    },
    {
      id: "cola_cvar_10s",
      nombre: "Episodio de cola severa (CVaR 95 % × √10 sesiones)",
      referencia: "CVaR95",
      choque_base_pct: -10.0,
      metodo: "Pérdida esperada en el 5 % peor diario escalada a 10 sesiones hábiles"
    }
  ];

  /* Función pura: deriva el contrato 14 desde los archivos 01, 02, 04, 05, 08, 10 y 13 (usado en DataLab sin tocar data/) */
  function construirDatosEstres(insumos) {
    const { d01, d02, d04, d05, d08, d10, corte } = insumos;
    const tickers = d01.map(a => a.ticker);
    const idxMap = Object.fromEntries(tickers.map((t, i) => [t, i]));
    const corr = d04.correlacion;
    const precios10 = Object.fromEntries(d10.map(a => [a.ticker, Number(a.ultimo)]));
    const vols = d01.map(a => Number(a.volatilidad_anual));
    const betas = d01.map(a => Number(a.beta_SPY));

    const idxQqq = idxMap.QQQ;
    const idxEpu = idxMap.EPU;
    const volQqq = Math.max(vols[idxQqq], 1e-6);
    const volEpu = Math.max(vols[idxEpu], 1e-6);

    const choquesPorTicker = {};
    const activos = d01.map((item, i) => {
      const tk = item.ticker;
      const serie = d02.cierres[tk];
      const rets = [];
      for (let k = 1; k < serie.length; k++) rets.push(serie[k] / serie[k - 1] - 1);
      const ult252 = rets.slice(-252).map(r => -r).sort((a, b) => a - b);
      const cola = Math.ceil(ult252.length * 0.05);
      const peor5 = ult252.slice(ult252.length - cola);
      const cvar95 = (peor5.reduce((s, v) => s + v, 0) / peor5.length) * 100;

      let pico = serie[0], ddMin = 0;
      for (let k = 0; k < serie.length; k++) {
        if (serie[k] > pico) pico = serie[k];
        const dd = (serie[k] / pico - 1) * 100;
        if (dd < ddMin) ddMin = dd;
      }

      let sumCorr = 0;
      for (let j = 0; j < tickers.length; j++) if (j !== i) sumCorr += corr[i][j];
      const corrMedia = sumCorr / (tickers.length - 1);

      const choques = {
        caida_mercado: Number((-10.0 * betas[i]).toFixed(2)),
        choque_tecnologico: Number((-15.0 * corr[i][idxQqq] * (vols[i] / volQqq)).toFixed(2)),
        estres_materias_primas: Number((-12.0 * corr[i][idxEpu] * (vols[i] / volEpu)).toFixed(2)),
        cola_cvar_10s: Number((-cvar95 * Math.sqrt(10)).toFixed(2))
      };
      choquesPorTicker[tk] = choques;
      const pred5 = d05.predicciones[tk];
      return {
        ticker: tk,
        nombre: item.nombre,
        grupo: item.grupo,
        ultimo: Number(precios10[tk].toFixed(2)),
        volatilidad_anual_pct: Number((vols[i] * 100).toFixed(2)),
        beta_spy: Number(betas[i].toFixed(3)),
        cvar95_diario_pct: Number(cvar95.toFixed(2)),
        max_drawdown_504d_pct: Number(ddMin.toFixed(2)),
        corr_media_universo: Number(corrMedia.toFixed(3)),
        consenso_clasificacion: pred5.consenso,
        prob_sube: Number(Number(pred5.prob_media).toFixed(3)),
        choques_pct: choques
      };
    });

    const carterasDef = {};
    (d08.niveles || []).forEach(niv => { carterasDef[niv.nivel] = niv.pesos; });
    carterasDef["Igual ponderado (1/N)"] = Object.fromEntries(tickers.map(t => [t, 1 / tickers.length]));

    const carterasReferencia = {};
    for (const [nombreC, pesos] of Object.entries(carterasDef)) {
      carterasReferencia[nombreC] = evaluarPesos(tickers, idxMap, corr, choquesPorTicker, pesos);
    }

    return {
      version: "1.0.0",
      fecha_corte: corte,
      aviso: "Simulación educativa de estrés paramétrico e interdependencia lineal (correlación y CVaR 95 %).",
      escenarios: ESCENARIOS_DEF,
      tickers,
      correlacion: corr,
      activos,
      carteras_referencia: carterasReferencia
    };
  }

  function evaluarPesos(tickers, idxMap, corr, choquesPorTicker, pesos) {
    const activosC = tickers.filter(t => (pesos[t] || 0) > 0);
    const pares = [];
    for (let i = 0; i < activosC.length; i++) {
      for (let j = i + 1; j < activosC.length; j++) {
        pares.push(corr[idxMap[activosC[i]]][idxMap[activosC[j]]]);
      }
    }
    const corrInt = pares.length ? Number((pares.reduce((s, v) => s + v, 0) / pares.length).toFixed(3)) : 0;
    const escenarios = {};
    for (const esc of ESCENARIOS_DEF) {
      let imp = 0, peorTk = activosC[0] || tickers[0], peorVal = Infinity;
      for (const t of activosC) {
        const c = (pesos[t] || 0) * choquesPorTicker[t][esc.id];
        imp += c;
        if (c < peorVal) { peorVal = c; peorTk = t; }
      }
      const impRed = Number(imp.toFixed(2));
      escenarios[esc.id] = {
        impacto_pct: impRed,
        impacto_usd_base_100k: Number((1000 * impRed).toFixed(2)),
        activo_mayor_caida: peorTk,
        contribucion_mayor_caida_pct: Number((Number.isFinite(peorVal) ? peorVal : 0).toFixed(2))
      };
    }
    return { num_activos: activosC.length, correlacion_interna_media: corrInt, escenarios };
  }

  /* Función pura de modelo de vista para una cartera + escenario concretos */
  function armarModeloVista(datos14, d08, nombreCartera, escenarioId, portafolioLocal) {
    const esc = datos14.escenarios.find(e => e.id === escenarioId) || datos14.escenarios[0];
    const idxMap = Object.fromEntries(datos14.tickers.map((t, i) => [t, i]));
    const actMap = Object.fromEntries(datos14.activos.map(a => [a.ticker, a]));

    let pesos = {};
    if (nombreCartera === "personal") {
      const pos = portafolioLocal?.posiciones || [];
      const totalVal = pos.reduce((s, p) => s + (p.cantidad || 0) * (actMap[p.ticker]?.ultimo || 0), 0);
      if (!pos.length || totalVal <= 0) {
        return { vacia: true, escenario: esc, filas: [], topTickers: [], matriz: [] };
      }
      pos.forEach(p => {
        const v = (p.cantidad || 0) * (actMap[p.ticker]?.ultimo || 0);
        if (v > 0) pesos[p.ticker] = v / totalVal;
      });
    } else if (nombreCartera === "Igual ponderado (1/N)") {
      datos14.tickers.forEach(t => { pesos[t] = 1 / datos14.tickers.length; });
    } else {
      const niv = (d08.niveles || []).find(n => n.nivel === nombreCartera) || d08.niveles[1];
      pesos = niv ? niv.pesos : {};
    }

    const filas = Object.entries(pesos)
      .filter(([tk, w]) => w > 0 && actMap[tk])
      .map(([tk, w]) => {
        const a = actMap[tk];
        const ch = a.choques_pct[esc.id];
        const contrib = Number((w * ch).toFixed(2));
        return {
          ticker: tk,
          nombre: a.nombre,
          grupo: a.grupo,
          peso_pct: Number((w * 100).toFixed(2)),
          choque_pct: ch,
          contribucion_pct: contrib,
          cvar95_diario_pct: a.cvar95_diario_pct,
          max_drawdown_504d_pct: a.max_drawdown_504d_pct,
          consenso: a.consenso_clasificacion
        };
      })
      .sort((a, b) => a.contribucion_pct - b.contribucion_pct);

    const choquesMap = Object.fromEntries(datos14.activos.map(a => [a.ticker, a.choques_pct]));
    const evalRes = evaluarPesos(datos14.tickers, idxMap, datos14.correlacion, choquesMap, pesos);
    const resumen = evalRes.escenarios[esc.id];

    const topTickers = filas.slice().sort((a, b) => b.peso_pct - a.peso_pct).slice(0, 6).map(f => f.ticker);
    const matriz = topTickers.map(t1 => topTickers.map(t2 => Number(datos14.correlacion[idxMap[t1]][idxMap[t2]].toFixed(2))));

    return {
      vacia: false,
      escenario: esc,
      impacto_pct: resumen.impacto_pct,
      impacto_usd_base_100k: resumen.impacto_usd_base_100k,
      correlacion_interna_media: evalRes.correlacion_interna_media,
      activo_mayor_caida: resumen.activo_mayor_caida,
      contribucion_mayor_caida_pct: resumen.contribucion_mayor_caida_pct,
      filas,
      topTickers,
      matriz
    };
  }

  function etiquetaCorrelacion(v) {
    if (v >= 0.65) return { simbolo: "▲", nivel: "Alta", cls: "dn" };
    if (v >= 0.30) return { simbolo: "■", nivel: "Media", cls: "mut" };
    return { simbolo: "▼", nivel: "Baja", cls: "up" };
  }

  /* Integración con el navegador cuando corre dentro de estres.html */
  if (typeof window !== "undefined" && typeof document !== "undefined" && document.body?.dataset?.page === "estres") {
    let datos14 = null, d08 = null, chart = null;

    async function cargarSegunModo() {
      d08 = await loadJSON("08_portafolios_3_niveles_riesgo.json");
      if (EIA.getModo() === "real") {
        datos14 = await loadJSON("14_estres_y_correlacion.json");
      } else {
        const [d01, d02, d04, d05, d10, d13] = await Promise.all([
          loadJSON("01_universo_tickers.json"),
          loadJSON("02_precios_sinteticos_504d.json"),
          loadJSON("04_matriz_correlacion_covarianza.json"),
          loadJSON("05_clasificadores_binarios.json"),
          loadJSON("10_dashboard_mercado.json"),
          loadJSON("13_patrones_y_parametros.json")
        ]);
        datos14 = construirDatosEstres({ d01, d02, d04, d05, d08, d10, corte: d13.fecha_ancla_precios });
      }
    }

    function leerUrl(focusH1) {
      const p = EIA.getParams();
      const qCart = p.get("cartera");
      const qEsc = p.get("esc");
      const validCart = ["Moderado", "Conservador", "Agresivo", "Igual ponderado (1/N)", "personal"];
      const validEsc = datos14.escenarios.map(e => e.id);

      if (qCart && !validCart.includes(qCart)) EIA.showInvalidRoute(qCart);
      else if (qEsc && !validEsc.includes(qEsc)) EIA.showInvalidRoute(qEsc);
      else EIA.clearInvalidRoute();

      if (qCart && validCart.includes(qCart)) $("#est-cartera").value = qCart;
      if (qEsc && validEsc.includes(qEsc)) $("#est-escenario").value = qEsc;

      pintar();
      if (focusH1) EIA.focusHeading();
    }

    function pintar() {
      const cartera = $("#est-cartera").value;
      const escId = $("#est-escenario").value;
      const vm = armarModeloVista(datos14, d08, cartera, escId, store("eia_port"));

      EIA.updateTitleAndCrumbs(`${cartera === "personal" ? "Mi cartera" : cartera}`);
      $("#est-metodo").textContent = `Método del escenario (${ datos14.fecha_corte }): ${vm.escenario.metodo}.`;

      if (vm.vacia) {
        $("#est-empty").hidden = false;
        $("#ek-pct").textContent = "—";
        $("#ek-usd").textContent = "—";
        $("#ek-corr").textContent = "—";
        $("#ek-worst").textContent = "Sin posiciones";
        $("#est-tb").innerHTML = `<tr><td colspan="8" class="l mut">Sin posiciones simuladas activas.</td></tr>`;
        $("#est-corr-tbl").innerHTML = "";
        $("#est-diag").textContent = "Agregue activos en Trading simulado o seleccione un portafolio modelo.";
        if (chart) chart.clear();
        return;
      }

      $("#est-empty").hidden = true;
      $("#ek-pct").className = "v " + fmt.cls(vm.impacto_pct);
      $("#ek-pct").textContent = fmt.pct(vm.impacto_pct);
      $("#ek-usd").className = "v " + fmt.cls(vm.impacto_usd_base_100k);
      $("#ek-usd").textContent = fmt.usd(vm.impacto_usd_base_100k);
      const etqC = etiquetaCorrelacion(vm.correlacion_interna_media);
      $("#ek-corr").className = "v " + etqC.cls;
      $("#ek-corr").textContent = `${fmt.n(vm.correlacion_interna_media, 2)} (${etqC.simbolo} ${etqC.nivel})`;
      $("#ek-worst").textContent = `${vm.activo_mayor_caida} (${fmt.n(vm.contribucion_mayor_caida_pct, 2)} pp)`;

      const nivelDiv = vm.correlacion_interna_media >= 0.60
        ? "Concentración elevada de movimiento conjunto: en una caída general los activos tienden a retroceder al mismo tiempo."
        : (vm.correlacion_interna_media >= 0.35
          ? "Diversificación moderada: parte de la cartera amortigua choques sectoriales específicos."
          : "Diversificación favorable: baja correlación media entre componentes.");
      $("#est-diag").innerHTML = `
        <p style="margin-top:0"><strong>Corte evaluado:</strong> <code>${datos14.fecha_corte}</code> (${EIA.getModo() === "real" ? "Reales · Yahoo" : "DataLab sintético"})</p>
        <p>${nivelDiv}</p>
        <p class="mut" style="font-size:.84rem;margin-bottom:0">El activo <strong>${vm.activo_mayor_caida}</strong> explica <strong>${fmt.n(vm.contribucion_mayor_caida_pct, 2)} puntos porcentuales</strong> de la variación total bajo <em>${vm.escenario.nombre}</em>.</p>
      `;

      // Matriz de correlación con doble canal (símbolo + texto + cifra)
      const hdrs = `<thead><tr><th scope="col" class="l">Activo</th>${vm.topTickers.map(t => `<th scope="col">${t}</th>`).join("")}</tr></thead>`;
      const bodyC = vm.topTickers.map((t1, i) => {
        const cols = vm.matriz[i].map((val, j) => {
          if (i === j) return `<td class="corr-cell"><strong>1,00</strong></td>`;
          const info = etiquetaCorrelacion(val);
          const bg = val >= 0.65 ? "rgba(179,38,30,0.13)" : (val < 0.30 ? "rgba(10,125,60,0.13)" : "transparent");
          return `<td class="corr-cell" style="background:${bg}"><strong>${fmt.n(val, 2)}</strong><br><span style="font-size:.73rem">${info.simbolo} ${info.nivel}</span></td>`;
        }).join("");
        return `<tr><th scope="row" class="l">${t1}</th>${cols}</tr>`;
      }).join("");
      $("#est-corr-tbl").innerHTML = hdrs + `<tbody>${bodyC}</tbody>`;

      // Tabla detallada
      $("#est-tb").innerHTML = vm.filas.map(f => `<tr data-ticker="${f.ticker}" tabindex="0">
        <th scope="row"><a href="activo.html?t=${encodeURIComponent(f.ticker)}"><strong>${f.ticker}</strong></a></th>
        <td class="l">${f.grupo}</td>
        <td>${fmt.n(f.peso_pct, 1)} %</td>
        <td class="${fmt.cls(f.choque_pct)}">${fmt.pct(f.choque_pct)}</td>
        <td class="${fmt.cls(f.contribucion_pct)}"><strong>${fmt.n(f.contribucion_pct, 2)} pp</strong></td>
        <td class="dn">-${fmt.n(f.cvar95_diario_pct, 2)} %</td>
        <td class="dn">${fmt.n(f.max_drawdown_504d_pct, 1)} %</td>
        <td class="${f.consenso === 'SUBE' ? 'up' : 'dn'}"><strong>${f.consenso === 'SUBE' ? '▲ SUBE' : '▼ BAJA'}</strong></td>
      </tr>`).join("");

      pintarGrafico(vm);
    }

    function pintarGrafico(vm) {
      const el = $("#est-chart");
      if (!window.echarts || !el) return;
      if (chart) chart.dispose();
      chart = echarts.init(el);
      const dark = document.documentElement.getAttribute("data-theme") === "dark" || (!document.documentElement.getAttribute("data-theme") && matchMedia("(prefers-color-scheme:dark)").matches);
      const tc = dark ? "#e9eff5" : "#14202e";
      const top = vm.filas.slice(0, 10).reverse();
      chart.setOption({
        animation: false,
        textStyle: { color: tc },
        tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
        grid: { left: 76, right: 24, top: 18, bottom: 32 },
        xAxis: { type: "value", axisLabel: { color: tc, formatter: "{value} pp" }, splitLine: { lineStyle: { color: dark ? "#2c3a49" : "#d3dce6" } } },
        yAxis: { type: "category", data: top.map(x => x.ticker), axisLabel: { color: tc } },
        series: [{
          name: "Contribución (pp)",
          type: "bar",
          data: top.map(x => ({
            value: x.contribucion_pct,
            itemStyle: { color: x.contribucion_pct < 0 ? (dark ? "#ff8a80" : "#b3261e") : (dark ? "#52d18a" : "#0a7d3c") }
          }))
        }]
      });
    }

    window.init = async function () {
      await cargarSegunModo();
      $("#est-escenario").innerHTML = datos14.escenarios.map(e => `<option value="${e.id}">${e.nombre}</option>`).join("");
      $("#est-cartera").onchange = () => {
        EIA.pushParam({ cartera: $("#est-cartera").value, esc: $("#est-escenario").value });
        pintar();
      };
      $("#est-escenario").onchange = () => {
        EIA.replaceParam({ cartera: $("#est-cartera").value, esc: $("#est-escenario").value });
        pintar();
      };
      window.addEventListener("popstate", () => leerUrl(true));
      window.addEventListener("resize", () => chart && chart.resize());
      window.onTheme = () => { const vm = armarModeloVista(datos14, d08, $("#est-cartera").value, $("#est-escenario").value, store("eia_port")); if (!vm.vacia) pintarGrafico(vm); };
      window.onLocaleChange = pintar;
      window.onModoChange = async () => { await cargarSegunModo(); pintar(); };
      leerUrl(false);
    };
  }

  return { ESCENARIOS_DEF, construirDatosEstres, armarModeloVista, etiquetaCorrelacion };
});
