/* Módulo Recomendaciones derivadas — Ernesto Investing AI (W14) */
(function () {
  let M, C, R, decs = {}, curEst = "todos", curGrp = "", focusT = "";

  function evaluate(tk) {
    const cp = C.predicciones[tk], rp = R.predicciones[tk];
    const sube = cp.consenso === "SUBE", ret = rp.retorno_proyectado_30d_pct, regSube = ret > 0;
    if (cp.confianza === "baja") {
      return { code: "debil", badge: "■ Evidencia débil", cls: "mut", why: "Confianza baja en el ensamble binario; revisar banda p10–p90." };
    }
    if (sube && regSube) {
      return { code: "favor", badge: "▲ Señales a favor", cls: "up", why: `Consenso SUBE (${cp.votos_sube}/18) coincide con proyección positiva (${fmt.pct(ret)}).` };
    }
    if (!sube && !regSube) {
      return { code: "contra", badge: "▼ Señales en contra", cls: "dn", why: `Consenso BAJA (${cp.votos_baja}/18) coincide con proyección negativa (${fmt.pct(ret)}).` };
    }
    return {
      code: "conflicto",
      badge: "⚠ Señales en conflicto",
      cls: "warn",
      why: `Discrepancia: clasificadores marcan ${cp.consenso} (${cp.votos_sube}/18), pero regresión a 30 sesiones proyecta ${fmt.pct(ret)}.`
    };
  }

  function decide(tk, val) {
    const prev = JSON.parse(JSON.stringify(decs));
    if (val === null) delete decs[tk];
    else decs[tk] = { estado: val, fecha: new Date().toISOString() };
    store("eia_decisions", decs);
    render();
    EIA.notify(
      val ? `✔ Recomendación de ${tk}: ${val}` : `Decisión sobre ${tk} borrada`,
      () => { decs = prev; store("eia_decisions", decs); render(); }
    );
  }

  function render() {
    const items = M.map(d => ({ d, cp: C.predicciones[d.ticker], rp: R.predicciones[d.ticker], ev: evaluate(d.ticker) }));
    const nFav = items.filter(x => x.ev.code === "favor").length;
    const nCon = items.filter(x => x.ev.code === "conflicto").length;
    const nCtr = items.filter(x => x.ev.code === "contra").length;
    const nDec = Object.keys(decs).length;

    $("#rec-kpis").innerHTML = `
      <div class="card kpi"><div class="mut">▲ Señales a favor</div><div class="v up">${nFav}</div><div class="mut">Coincidencia alcista</div></div>
      <div class="card kpi"><div class="mut">⚠ Señales en conflicto</div><div class="v" style="color:var(--warn)">${nCon}</div><div class="mut">Modelos discrepan</div></div>
      <div class="card kpi"><div class="mut">▼ Señales en contra</div><div class="v dn">${nCtr}</div><div class="mut">Coincidencia bajista</div></div>
      <div class="card kpi"><div class="mut">Decisiones tomadas</div><div class="v">${nDec}</div><div class="mut">Guardadas en este navegador</div></div>
    `;

    const filtered = items.filter(x => (curEst === "todos" || x.ev.code === curEst) && (!curGrp || x.d.grupo === curGrp));
    if (!filtered.length) {
      $("#rec-tb").innerHTML = `<tr><td colspan="6" class="l mut">Ningún activo coincide con el filtro actual.</td></tr>`;
      return;
    }

    $("#rec-tb").innerHTML = filtered.map(({ d, cp, rp, ev }) => {
      const my = decs[d.ticker]?.estado;
      const hi = focusT === d.ticker ? 'style="background:var(--hl)"' : "";
      return `<tr data-ticker="${d.ticker}" tabindex="0" ${hi}>
        <th scope="row"><a href="activo.html?t=${encodeURIComponent(d.ticker)}"><strong>${d.ticker}</strong></a><br><span class="mut" style="font-weight:400;font-size:.78rem">${d.grupo}</span></th>
        <td class="l"><strong class="${ev.cls}">${ev.badge}</strong><br><span class="mut" style="font-size:.84rem">${ev.why}</span></td>
        <td class="${cp.consenso === 'SUBE' ? 'up' : 'dn'}"><strong>${cp.consenso === 'SUBE' ? '▲ SUBE' : '▼ BAJA'}</strong><br><span class="mut" style="font-size:.8rem">P=${fmt.n(cp.prob_media * 100, 1)} %</span></td>
        <td class="${fmt.cls(rp.retorno_proyectado_30d_pct)}"><strong>${fmt.pct(rp.retorno_proyectado_30d_pct)}</strong><br><span class="mut" style="font-size:.8rem">p10–p90 visible</span></td>
        <td>${my ? `<span class="tag sim">${my.toUpperCase()}</span>` : '<span class="mut">Sin decidir</span>'}</td>
        <td>
          <div class="row" style="gap:.3rem;justify-content:flex-end">
            <button type="button" class="sm primary" data-dec="aceptada" data-tk="${d.ticker}">Aceptar</button>
            <button type="button" class="sm" data-dec="descartada" data-tk="${d.ticker}">Descartar</button>
            ${my ? `<button type="button" class="sm" data-dec="" data-tk="${d.ticker}" aria-label="Limpiar decisión de ${d.ticker}">✕</button>` : ""}
          </div>
        </td>
      </tr>`;
    }).join("");

    $$("[data-dec]", $("#rec-tb")).forEach(b => b.onclick = () => decide(b.dataset.tk, b.dataset.dec || null));
  }

  function syncFromUrl(focusH1) {
    const p = EIA.getParams();
    const est = p.get("estado") || "todos";
    const grp = p.get("grupo") || "";
    const tk = p.get("t") || "";
    const valid = M.map(x => x.ticker);
    if (tk && !valid.includes(tk)) EIA.showInvalidRoute(tk);
    else EIA.clearInvalidRoute();
    focusT = valid.includes(tk) ? tk : "";
    curEst = ["todos", "favor", "conflicto", "contra"].includes(est) ? est : "todos";
    curGrp = grp;
    $$("input[name='est']").forEach(r => { r.checked = r.value === curEst; });
    $("#rec-grp").value = [...$("#rec-grp").options].some(o => o.value === curGrp) ? curGrp : "";
    EIA.updateTitleAndCrumbs(focusT || (curEst !== "todos" ? curEst : ""));
    render();
    if (focusH1) EIA.focusHeading();
  }

  window.init = async function () {
    [M, C, R] = await Promise.all([
      loadJSON("10_dashboard_mercado.json"),
      loadJSON("05_clasificadores_binarios.json"),
      loadJSON("06_regresores_precio_30d.json")
    ]);
    decs = store("eia_decisions") || {};
    const gs = [...new Set(M.map(d => d.grupo))];
    $("#rec-grp").insertAdjacentHTML("beforeend", gs.map(g => `<option value="${g}">${g}</option>`).join(""));

    $$("input[name='est']").forEach(r => r.addEventListener("change", () => {
      curEst = r.value;
      EIA.replaceParam({ estado: curEst === "todos" ? null : curEst }, curEst !== "todos" ? curEst : "");
      render();
    }));
    $("#rec-grp").addEventListener("change", () => {
      curGrp = $("#rec-grp").value;
      EIA.replaceParam({ grupo: curGrp || null });
      render();
    });

    window.addEventListener("popstate", () => syncFromUrl(true));
    window.onLocaleChange = render;
    syncFromUrl(false);
  };
})();
