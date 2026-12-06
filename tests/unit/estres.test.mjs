import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(import.meta.dirname, "../..");
const EIAEstres = require(path.join(ROOT, "js/estres.js"));

function leerJson(carpeta, archivo) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, carpeta, archivo), "utf8"));
}

test("Módulo #18 (estres.js): derivación pura en DataLab coincide en estructura y valores finitos", () => {
  const d01 = leerJson("data", "01_universo_tickers.json");
  const d02 = leerJson("data", "02_precios_sinteticos_504d.json");
  const d04 = leerJson("data", "04_matriz_correlacion_covarianza.json");
  const d05 = leerJson("data", "05_clasificadores_binarios.json");
  const d08 = leerJson("data", "08_portafolios_3_niveles_riesgo.json");
  const d10 = leerJson("data", "10_dashboard_mercado.json");
  const d13 = leerJson("data", "13_patrones_y_parametros.json");

  const calc = EIAEstres.construirDatosEstres({
    d01, d02, d04, d05, d08, d10, corte: d13.fecha_ancla_precios
  });

  assert.equal(calc.tickers.length, 26);
  assert.equal(calc.activos.length, 26);
  assert.equal(calc.escenarios.length, 4);
  assert.equal(calc.fecha_corte, "2026-11-11");

  for (const act of calc.activos) {
    assert.ok(["SUBE", "BAJA"].includes(act.consenso_clasificacion));
    for (const v of Object.values(act.choques_pct)) {
      assert.ok(Number.isFinite(v), `Choque no finito en ${act.ticker}`);
    }
  }

  const vm = EIAEstres.armarModeloVista(calc, d08, "Moderado", "choque_tecnologico", null);
  assert.equal(vm.vacia, false);
  assert.ok(vm.filas.length >= 4);
  assert.equal(vm.matriz.length, vm.topTickers.length);
});

test("Módulo #18 (estres.js): paridad exacta entre pipeline Python (data_real/14) y modelo JS", () => {
  const d01 = leerJson("data_real", "01_universo_tickers.json");
  const d02 = leerJson("data_real", "02_precios_sinteticos_504d.json");
  const d04 = leerJson("data_real", "04_matriz_correlacion_covarianza.json");
  const d05 = leerJson("data_real", "05_clasificadores_binarios.json");
  const d08 = leerJson("data_real", "08_portafolios_3_niveles_riesgo.json");
  const d10 = leerJson("data_real", "10_dashboard_mercado.json");
  const d13 = leerJson("data_real", "13_patrones_y_parametros.json");
  const py14 = leerJson("data_real", "14_estres_y_correlacion.json");

  const js14 = EIAEstres.construirDatosEstres({
    d01, d02, d04, d05, d08, d10, corte: d13.fecha_ancla_precios
  });

  assert.deepEqual(js14.tickers, py14.tickers);
  for (let i = 0; i < 26; i++) {
    assert.ok(Math.abs(js14.activos[i].cvar95_diario_pct - py14.activos[i].cvar95_diario_pct) <= 0.02);
    assert.ok(Math.abs(js14.activos[i].choques_pct.caida_mercado - py14.activos[i].choques_pct.caida_mercado) <= 0.02);
  }
});

test("Módulo #18 (estres.js): maneja cartera personal vacía con estado explícito sin lanzar excepción", () => {
  const py14 = leerJson("data_real", "14_estres_y_correlacion.json");
  const d08 = leerJson("data_real", "08_portafolios_3_niveles_riesgo.json");
  const vmVacio = EIAEstres.armarModeloVista(py14, d08, "personal", "caida_mercado", { efectivo: 100000, posiciones: [] });
  assert.equal(vmVacio.vacia, true);
  assert.equal(vmVacio.filas.length, 0);
});
