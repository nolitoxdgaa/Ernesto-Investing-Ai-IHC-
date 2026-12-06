import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");

const EXPECTED_PAGES = [
  ["index.html", "dashboard"],
  ["activo.html", "activo"],
  ["comparador.html", "comparador"],
  ["watchlist.html", "watchlist"],
  ["recomendaciones.html", "recomendaciones"],
  ["clasificacion.html", "clasificacion"],
  ["regresion.html", "regresion"],
  ["optimizador.html", "optimizador"],
  ["portafolios.html", "portafolios"],
  ["backtesting.html", "backtesting"],
  ["estres.html", "estres"],
  ["trading.html", "trading"],
  ["ordenes.html", "ordenes"],
  ["leaderboard.html", "leaderboard"],
  ["perfil.html", "perfil"],
  ["configuracion.html", "configuracion"],
  ["ayuda.html", "ayuda"],
  ["acercade.html", "acercade"]
];

test("Integridad de las 18 páginas HTML, cabecera anti-CLS, migas y PWA", () => {
  const swTxt = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const commonTxt = fs.readFileSync(path.join(ROOT, "js/common.js"), "utf8");

  for (const [file, pageId] of EXPECTED_PAGES) {
    const full = path.join(ROOT, file);
    assert.ok(fs.existsSync(full), `Falta página ${file}`);
    const html = fs.readFileSync(full, "utf8");
    assert.match(html, new RegExp(`data-page="${pageId}"`), `${file} debe declarar data-page="${pageId}"`);
    assert.ok(html.includes('<header class="top"></header>'), `${file} debe reservar header.top`);
    assert.ok(html.includes('id="migas-wrap"'), `${file} debe incluir contenedor de migas`);
    assert.ok(html.includes('manifest.webmanifest'), `${file} debe enlazar manifest PWA`);
    assert.ok(swTxt.includes(`./${file}`), `${file} debe estar registrado en sw.js`);
    assert.ok(commonTxt.includes(`"${file}"`), `${file} debe estar registrado en NAV_GROUPS de js/common.js`);
    assert.ok(!/Regresi[oó]n 30 d[ií]as/i.test(html), `${file} contiene terminología prohibida 'Regresión 30 días'`);
  }
});

test("Internacionalización (es-PE, en-US, ar-EG) contiene todas las claves de navegación y modo dual", () => {
  const reqKeys = [
    "nav_dash", "nav_activo", "nav_comparador", "nav_watch", "nav_recomendaciones",
    "nav_clasificacion", "nav_regresion", "nav_opt", "nav_portafolios", "nav_backtesting",
    "nav_estres", "nav_trade", "nav_ordenes", "nav_leaderboard", "nav_perfil",
    "nav_config", "nav_ayuda", "nav_acercade", "mode_datalab", "mode_real", "disclaimer_real"
  ];
  for (const loc of ["es-PE", "en-US", "ar-EG"]) {
    const dict = JSON.parse(fs.readFileSync(path.join(ROOT, "locales", `${loc}.json`), "utf8"));
    for (const k of reqKeys) {
      assert.ok(typeof dict[k] === "string" && dict[k].trim().length > 0, `Falta clave ${k} en locales/${loc}.json`);
    }
  }
});

test("Veracidad del Optimizador: cero activos elegibles escritos a mano en optimizador.html", () => {
  const html = fs.readFileSync(path.join(ROOT, "optimizador.html"), "utf8");
  assert.ok(!html.includes("BHP"), "optimizador.html no debe tener tickers ajenos escritos a mano");
  assert.ok(html.includes('id="eleg-cod"'), "optimizador.html debe poblar elegibles dinámicamente desde JSON");
});
