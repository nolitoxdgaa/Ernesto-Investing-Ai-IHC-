import { test, expect } from "@playwright/test";

const PAGINAS = [
  "index.html", "activo.html", "comparador.html", "watchlist.html",
  "recomendaciones.html", "clasificacion.html", "regresion.html",
  "optimizador.html", "portafolios.html", "backtesting.html", "estres.html",
  "trading.html", "ordenes.html", "leaderboard.html",
  "perfil.html", "configuracion.html", "ayuda.html", "acercade.html"
];

test("Las 18 pantallas abren sin errores JS ni desborde horizontal en escritorio (1366px) y móvil (375px)", async ({ page }) => {
  const errores = [];
  page.on("pageerror", err => errores.push(err.message));

  for (const ancho of [1366, 375]) {
    await page.setViewportSize({ width: ancho, height: 820 });
    for (const p of PAGINAS) {
      await page.goto(`/${p}`, { waitUntil: "networkidle" });
      const desborde = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(desborde, `Desborde en ${p} a ${ancho}px`).toBeLessThanOrEqual(0);
      await expect(page.locator("main h1")).toBeVisible();
    }
  }
  expect(errores).toEqual([]);
});

test("Modo Reales · Yahoo (?modo=real), árabe RTL (?lang=ar-EG) y nuevo módulo estres.html funcionan de punta a punta", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 820 });
  await page.goto("/estres.html?modo=real&cartera=Agresivo&esc=choque_tecnologico", { waitUntil: "networkidle" });
  await expect(page.locator("#modo-sel")).toHaveValue("real");
  await expect(page.locator("#est-cartera")).toHaveValue("Agresivo");
  await expect(page.locator("#ek-pct")).not.toHaveText("…");

  await page.goto("/index.html?lang=ar-EG", { waitUntil: "networkidle" });
  const dir = await page.evaluate(() => document.documentElement.dir);
  expect(dir).toBe("rtl");
});
