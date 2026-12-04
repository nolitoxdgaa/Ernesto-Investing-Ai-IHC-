/* Módulo Detalle de activo — Ernesto Investing AI (W14) */
(function () {
  let M, O, C, R, ch = null, curT = "NVDA", curRng = 120;

  function deriveRec(cPred, rPred) {
    const sube = cPred.consenso === "SUBE";
    const ret = rPred.retorno_proyectado_30d_pct;
    const regSube = ret > 0;
    if (cPred.confianza === "baja") return { label: "Evidencia débil", cls: "mut", why: "La confianza del consenso de clasificadores es baja." };
    if (sube && regSube) return { label: "▲ Señales a favor", cls: "up", why: "Clasificación binaria en SUBE y retorno mediano proyectado positivo." };
    if (!sube && !regSube) return { label: "▼ Señales en contra", cls: "dn", why: "Clasificación binaria en BAJA y retorno mediano proyectado negativo." };
    return { label: "⚠ Señales en conflicto", cls: "warn", why: "Los clasificadores y la regresión a 30 sesiones apuntan en direcciones opuestas." };
  }

  function render() {
    const d = M.find(x => x.ticker === curT);
    const o = O.series[curT];
    if (!d || !o) return;
    window.__activeTicker = curT;

    $("#act-h1").textContent = `${curT} · ${d.nombre}`;
    const w = store("eia_watch") || ["NVDA", "SPY", "EPU", "SCCO", "XLK"];
    $("#btn-follow").textContent = w.includes(curT) ? `★ Siguiendo ${curT} (S)` : `☆ Seguir ${curT} (S)`;
    $("#lnk-alert").href = `watchlist.html?nuevo=${encodeURIComponent(curT)}`;
    $("#lnk-comp").href = `comparador.html?activos=${encodeURIComponent(curT)},SPY`;
    $("#lnk-trade").href = `trading.html?t=${encodeURIComponent(curT)}`;

    const sliceN = Math.min(curRng, O.fechas.length);
    const startIdx = O.fechas.length - sliceN;
    const highs = o.h.slice(startIdx), lows = o.l.slice(startIdx);
    const minP = Math.min(...lows), maxP = Math.max(...highs);

    $("#act-kpis").innerHTML = `
      <div class="card kpi">
        <div class="mut">${d.grupo} · ${d.sector || "Bursátil"}</div>
        <div class="v">${fmt.usd(d.ultimo)}</div>
        <div class="${fmt.cls(d.var_1d_pct)}">${fmt.pct(d.var_1d_pct)} (1 sesión) · 1m: ${fmt.pct(d.var_1m_pct)}</div>
      </div>
      <div class="card kpi">
        <div class="mut">Rango últimas ${sliceN} sesiones</div>
        <div class="v" style="font-size:1.3rem">${fmt.usd(minP)} – ${fmt.usd(maxP)}</div>
        <div class="mut">Fecha de corte sintético: 2026-11-11</div>
      </div>
      <div class="card kpi">
        <div class="mut">Volumen diario / Riesgo anual</div>
        <div class="v" style="font-size:1.3rem">${fmt.n(d.volumen / 1e6, 2)} M</div>
        <div class="mut">Volatilidad: ${fmt.n(d.volatilidad_anual_pct, 1)} % · Beta SPY: ${fmt.n(d.beta_vs_SPY, 2)}</div>
      </div>
    `;

    // Ficha integrada del modelo
    const cp = C.predicciones[curT];
    const rp = R.predicciones[curT];
    const rec = deriveRec(cp, rp);
    const med30 = rp.ensamble_mediana[rp.ensamble_mediana.length - 1];
    const p10 = rp.banda_p10[rp.banda_p10.length - 1];
    const p90 = rp.banda_p90[rp.banda_p90.length - 1];

    $("#model-card").innerHTML = `
      <h2 style="margin-top:0">Ficha integrada de modelos</h2>
      <p class="tag sim" style="margin-bottom:.6rem">Pronóstico simulado · Horizonte: 30 sesiones</p>
      <dl class="metrics" style="grid-template-columns:1fr">
        <div>
          <dt>1. Clasificación binaria (18 modelos ML/DL)</dt>
          <dd><span class="${cp.consenso === 'SUBE' ? 'up' : 'dn'}">${cp.consenso === 'SUBE' ? '▲ SUBE' : '▼ BAJA'}</span> · Votos: ${cp.votos_sube} SUBE / ${cp.votos_baja} BAJA · P(SUBE) media: ${fmt.n(cp.prob_media * 100, 1)} % (confianza ${cp.confianza})</dd>
        </div>
        <div style="margin-top:.4rem">
          <dt>2. Regresión a 30 sesiones (mediana e incertidumbre)</dt>
          <dd>Mediana: ${fmt.usd(med30)} <span class="${fmt.cls(rp.retorno_proyectado_30d_pct)}">(${fmt.pct(rp.retorno_proyectado_30d_pct)})</span><br>
          <span class="mut" style="font-weight:400;font-size:.85rem">Banda p10–p90: ${fmt.usd(p10)} a ${fmt.usd(p90)}</span></dd>
        </div>
        <div style="margin-top:.4rem">
          <dt>3. Recomendación derivada (regla explícita)</dt>
          <dd><span class="${rec.cls}">${rec.label}</span><br><span class="mut" style="font-weight:400;font-size:.85rem">${rec.why}</span></dd>
        </div>
      </dl>
      <div class="row" style="gap:.4rem;margin-top:.8rem">
        <a class="btn sm" href="clasificacion.html?t=${encodeURIComponent(curT)}">Abrir Clasificación</a>
        <a class="btn sm" href="regresion.html?t=${encodeURIComponent(curT)}">Abrir Regresión 30s</a>
        <a class="btn sm primary" href="recomendaciones.html?t=${encodeURIComponent(curT)}">Aceptar / Descartar</a>
      </div>
    `;

    drawChart(startIdx);
  }

  function drawChart(startIdx) {
    const el = $("#act-chart"), o = O.series[curT];
    if (!window.echarts || !o) return;
    if (ch) ch.dispose();
    ch = echarts.init(el);
    const dark = document.documentElement.getAttribute("data-theme") === "dark" || (!document.documentElement.getAttribute("data-theme") && matchMedia("(prefers-color-scheme:dark)").matches);
    const tc = dark ? "#e9eff5" : "#14202e";
    const gridLine = dark ? "#2c3a49" : "#d3dce6";
    const dates = O.fechas.slice(startIdx);
    const candles = o.o.slice(startIdx).map((op, i) => [op, o.c[startIdx + i], o.l[startIdx + i], o.h[startIdx + i]]);
    const vols = o.v ? o.v.slice(startIdx) : candles.map(() => 1000000);

    ch.setOption({
      animation: false,
      textStyle: { color: tc },
      tooltip: { trigger: "axis", axisPointer: { type: "cross" } },
      grid: [
        { left: 58, right: 16, top: 18, height: "62%" },
        { left: 58, right: 16, top: "76%", height: "16%" }
      ],
      xAxis: [
        { type: "category", data: dates, axisLabel: { show: false } },
        { type: "category", gridIndex: 1, data: dates, axisLabel: { color: tc, fontSize: 11 } }
      ],
      yAxis: [
        { scale: true, axisLabel: { color: tc }, splitLine: { lineStyle: { color: gridLine } } },
        { scale: true, gridIndex: 1, splitNumber: 2, axisLabel: { show: false }, splitLine: { show: false } }
      ],
      series: [
        { name: curT, type: "candlestick", data: candles, itemStyle: { color: "#0a7d3c", color0: "#b3261e", borderColor: "#0a7d3c", borderColor0: "#b3261e" } },
        { name: "Volumen", type: "bar", xAxisIndex: 1, yAxisIndex: 1, data: vols, itemStyle: { color: dark ? "#52d1a266" : "#0b4f9c55" } }
      ]
    });
  }

  function syncFromUrl(focusH1) {
    const p = EIA.getParams();
    const reqT = p.get("t");
    const reqR = Number(p.get("rango")) || 120;
    const valid = M.map(x => x.ticker);
    if (reqT && !valid.includes(reqT)) {
      EIA.showInvalidRoute(reqT);
      curT = "NVDA";
    } else {
      EIA.clearInvalidRoute();
      curT = reqT || "NVDA";
    }
    curRng = [30, 60, 120].includes(reqR) ? reqR : 120;
    $("#sel-act").value = curT;
    $$("input[name='rng']").forEach(r => { r.checked = Number(r.value) === curRng; });
    if (!reqT || valid.includes(reqT)) EIA.updateTitleAndCrumbs(curT);
    render();
    if (focusH1) EIA.focusHeading();
  }

  window.init = async function () {
    [M, O, C, R] = await Promise.all([
      loadJSON("10_dashboard_mercado.json"),
      loadJSON("03_ohlcv_sintetico_120d.json"),
      loadJSON("05_clasificadores_binarios.json"),
      loadJSON("06_regresores_precio_30d.json")
    ]);
    $("#sel-act").innerHTML = M.map(x => `<option value="${x.ticker}">${x.ticker} — ${x.nombre}</option>`).join("");
    $("#sel-act").addEventListener("change", () => {
      EIA.clearInvalidRoute();
      curT = $("#sel-act").value;
      EIA.pushParam({ t: curT, rango: curRng === 120 ? null : curRng }, curT);
      render();
    });
    $$("input[name='rng']").forEach(r => r.addEventListener("change", () => {
      curRng = Number(r.value);
      EIA.replaceParam({ t: curT, rango: curRng === 120 ? null : curRng }, curT);
      render();
    }));
    $("#btn-follow").addEventListener("click", () => EIA.toggleFollowTicker(curT));
    window.addEventListener("popstate", () => syncFromUrl(true));
    window.addEventListener("resize", () => ch && ch.resize());
    window.onTheme = () => render();
    window.onLocaleChange = () => render();
    window.onExternalDataChange = () => render();
    syncFromUrl(false);
  };
})();
