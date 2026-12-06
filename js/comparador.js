/* Módulo Comparador de activos — Ernesto Investing AI (Mejorado en W15: periodo URL + correlación + CLS=0) */
(function () {
  let M, H, C, R, COR, ch = null, sel = ["NVDA", "MSFT", "SPY"], per = 120;
  const PAL = ["#0b4f9c", "#0a7d3c", "#b3261e", "#8a5a00"];
  const PAL_DARK = ["#7db7ff", "#52d18a", "#ff8a80", "#ffcc66"];

  function parseUrl(focusH1) {
    const p = EIA.getParams();
    const raw = p.get("activos");
    const qPer = Number(p.get("periodo"));
    if ([30, 60, 120].includes(qPer)) per = qPer;
    $$("input[name='cmp-per']").forEach(r => { r.checked = Number(r.value) === per; });

    const valid = M.map(x => x.ticker);
    if (raw) {
      const parts = raw.split(",").map(s => s.trim().toUpperCase()).filter(Boolean);
      const bad = parts.filter(x => !valid.includes(x));
      const good = [...new Set(parts.filter(x => valid.includes(x)))].slice(0, 4);
      if (bad.length) EIA.showInvalidRoute(bad.join(", "));
      else EIA.clearInvalidRoute();
      if (good.length) sel = good;
    } else {
      EIA.clearInvalidRoute();
    }
    EIA.updateTitleAndCrumbs(`${sel.join(" vs ")} (${per}s)`);
    render();
    if (focusH1) EIA.focusHeading();
  }

  function syncState(mode) {
    const patch = { activos: sel.join(","), periodo: per === 120 ? null : String(per) };
    const lbl = `${sel.join(" vs ")} (${per}s)`;
    if (mode === "push") EIA.pushParam(patch, lbl);
    else EIA.replaceParam(patch, lbl);
  }

  function commitSel(next, mode) {
    const prev = [...sel];
    sel = next;
    EIA.clearInvalidRoute();
    syncState(mode);
    render();
    EIA.notify(`Comparando: ${sel.join(", ")}`, () => {
      sel = prev;
      syncState("replace");
      render();
    });
  }

  function renderCorrSummary() {
    const box = $("#cmp-corr-box");
    if (!box || !COR || sel.length < 2) {
      if (box) box.innerHTML = `Seleccione al menos 2 activos para ver su diversificación por correlación. <button type="button" class="sm" id="cmp-add-spy">+ Comparar con SPY</button>`;
      $("#cmp-add-spy")?.addEventListener("click", () => { if (!sel.includes("SPY")) commitSel([...sel, "SPY"], "push"); });
      return;
    }
    const idx = tk => COR.tickers.indexOf(tk);
    const pairs = [];
    for (let i = 0; i < sel.length; i++) {
      for (let j = i + 1; j < sel.length; j++) {
        const v = COR.correlacion[idx(sel[i])][idx(sel[j])];
        const tag = v >= 0.65 ? "▲ Alta" : (v >= 0.30 ? "■ Media" : "▼ Baja/Diversifica");
        pairs.push(`<span><strong>${sel[i]}–${sel[j]}:</strong> ${fmt.n(v, 2)} (${tag})</span>`);
      }
    }
    box.innerHTML = `<strong>Correlación histórica par-a-par:</strong> ${pairs.join(" · ")} · <a href="estres.html">Abrir Simulador de estrés →</a>`;
  }

  function render() {
    $("#cmp-chart-title").textContent = `Evolución relativa normalizada (Base 100 = hace ${per} sesiones)`;
    $("#cmp-chips").innerHTML = sel.map(tk => `
      <span class="tag" style="font-size:.88rem;padding:.25rem .65rem;display:inline-flex;align-items:center;gap:.4rem">
        <a href="activo.html?t=${encodeURIComponent(tk)}"><strong>${tk}</strong></a>
        <button type="button" class="sm" data-rm="${tk}" aria-label="Quitar ${tk} de la comparación" style="min-height:1.5rem;min-width:1.5rem;padding:0 .35rem">✕</button>
      </span>
    `).join("");

    $$("[data-rm]").forEach(b => b.onclick = () => {
      if (sel.length <= 1) { $("#cmp-msg").textContent = "Mantenga al menos 1 activo para visualizar el gráfico."; return; }
      $("#cmp-msg").textContent = "";
      commitSel(sel.filter(x => x !== b.dataset.rm), "replace");
    });

    renderCorrSummary();

    $("#cmp-tb").innerHTML = sel.map(tk => {
      const d = M.find(x => x.ticker === tk);
      const cp = C.predicciones[tk];
      const rp = R.predicciones[tk];
      return `<tr data-ticker="${tk}" tabindex="0">
        <th scope="row"><a href="activo.html?t=${encodeURIComponent(tk)}"><strong>${tk}</strong></a></th>
        <td class="l">${d.grupo}</td>
        <td>${fmt.usd(d.ultimo)}</td>
        <td class="${fmt.cls(d.var_1m_pct)}">${fmt.pct(d.var_1m_pct)}</td>
        <td class="${fmt.cls(d.var_3m_pct)}">${fmt.pct(d.var_3m_pct)}</td>
        <td>${fmt.n(d.volatilidad_anual_pct, 1)} %</td>
        <td>${fmt.n(d.beta_vs_SPY, 2)}</td>
        <td class="${cp.consenso === 'SUBE' ? 'up' : 'dn'}"><strong>${cp.consenso === 'SUBE' ? '▲ SUBE' : '▼ BAJA'}</strong> (${fmt.n(cp.prob_media * 100, 0)} %)</td>
        <td class="${fmt.cls(rp.retorno_proyectado_30d_pct)}">${fmt.pct(rp.retorno_proyectado_30d_pct)}</td>
      </tr>`;
    }).join("");

    drawChart();
  }

  function drawChart() {
    const el = $("#cmp-chart");
    if (!window.echarts) return;
    if (ch) ch.dispose();
    ch = echarts.init(el);
    const dark = document.documentElement.getAttribute("data-theme") === "dark" || (!document.documentElement.getAttribute("data-theme") && matchMedia("(prefers-color-scheme:dark)").matches);
    const tc = dark ? "#e9eff5" : "#14202e";
    const pal = dark ? PAL_DARK : PAL;
    const dates = H.fechas.slice(-per);

    const series = sel.map((tk, i) => {
      const arr = H.cierres[tk].slice(-per);
      const base = arr[0] || 1;
      return {
        name: tk,
        type: "line",
        showSymbol: false,
        lineStyle: { width: 2.3, type: ["solid", "dashed", "dotted", "dashDot"][i % 4] },
        itemStyle: { color: pal[i % pal.length] },
        data: arr.map(v => Number(((v / base) * 100).toFixed(2)))
      };
    });

    ch.setOption({
      animation: false,
      textStyle: { color: tc },
      tooltip: { trigger: "axis" },
      legend: { top: 4, textStyle: { color: tc } },
      grid: { left: 52, right: 18, top: 38, bottom: 32 },
      xAxis: { type: "category", data: dates, axisLabel: { color: tc } },
      yAxis: { scale: true, axisLabel: { color: tc, formatter: "{value}" }, splitLine: { lineStyle: { color: dark ? "#2c3a49" : "#d3dce6" } } },
      series
    });
  }

  window.init = async function () {
    [M, H, C, R, COR] = await Promise.all([
      loadJSON("10_dashboard_mercado.json"),
      loadJSON("02_precios_sinteticos_504d.json"),
      loadJSON("05_clasificadores_binarios.json"),
      loadJSON("06_regresores_precio_30d.json"),
      loadJSON("04_matriz_correlacion_covarianza.json")
    ]);
    $("#cmp-add").innerHTML = M.map(x => `<option value="${x.ticker}">${x.ticker} — ${x.nombre}</option>`).join("");
    $("#btn-cmp-add").onclick = () => {
      const tk = $("#cmp-add").value;
      if (sel.includes(tk)) { $("#cmp-msg").textContent = `${tk} ya está incluido en la comparación.`; return; }
      if (sel.length >= 4) { $("#cmp-msg").textContent = "Máximo 4 activos simultáneos. Quite uno antes de añadir otro."; return; }
      $("#cmp-msg").textContent = "";
      commitSel([...sel, tk], "push");
    };
    $$("input[name='cmp-per']").forEach(r => r.onchange = () => {
      per = Number(r.value);
      syncState("replace");
      render();
    });
    $$("[data-preset]").forEach(b => b.onclick = () => {
      $("#cmp-msg").textContent = "";
      commitSel(b.dataset.preset.split(","), "push");
    });
    window.addEventListener("popstate", () => parseUrl(true));
    window.addEventListener("resize", () => ch && ch.resize());
    window.onTheme = drawChart;
    window.onLocaleChange = render;
    parseUrl(false);
  };
})();
