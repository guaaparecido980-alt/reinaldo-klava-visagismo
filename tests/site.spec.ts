import { test, expect } from "@playwright/test";

const erros = (page: import("@playwright/test").Page) => {
  const lista: string[] = [];
  page.on("pageerror", (e) => lista.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") lista.push(m.text()); });
  return lista;
};

test("carrega sem erros, com SEO básico e dados estruturados válidos", async ({ page }) => {
  const e = erros(page);
  const r = await page.goto("/");
  expect(r?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toContainText("Reinaldo");
  expect((await page.title()).toLowerCase()).toContain("visagismo");
  const desc = await page.locator('meta[name="description"]').getAttribute("content");
  expect(desc!.length).toBeGreaterThan(80);
  expect(desc!.length).toBeLessThanOrEqual(170);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /og-image\.jpg$/);
  const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
  const grafo = JSON.parse(ld!)["@graph"] as { "@type": string }[];
  expect(grafo.map((g) => g["@type"])).toEqual(expect.arrayContaining(["Person", "BarberShop", "FAQPage", "Service"]));
  expect(ld).not.toContain("aggregateRating");
  await page.waitForTimeout(3500);
  expect(e).toEqual([]);
});

for (const largura of [360, 375, 390, 430, 768, 1024, 1440, 1920]) {
  test(`sem rolagem lateral em ${largura}px`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 900 });
    await page.goto("/");
    await page.waitForTimeout(500);
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(sobra).toBeLessThanOrEqual(0);
  });
}

test("menu do celular abre, fecha pelo X, por Esc e ao tocar num link", async ({ page, isMobile }) => {
  test.skip(!isMobile, "menu só existe no celular");
  await page.goto("/");
  await page.waitForTimeout(3600);
  const abrir = page.getByRole("button", { name: "Abrir menu" });
  const menu = page.locator("#menu-movel");
  await abrir.click();
  await expect(menu).toHaveAttribute("aria-hidden", "false");
  // o X precisa ficar acima do painel
  const box = (await page.getByRole("button", { name: "Fechar menu" }).boundingBox())!;
  const noTopo = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest("button")?.getAttribute("aria-label"), [box.x + box.width / 2, box.y + box.height / 2]);
  expect(noTopo).toBe("Fechar menu");
  await page.getByRole("button", { name: "Fechar menu" }).click();
  await expect(menu).toHaveAttribute("aria-hidden", "true");
  await abrir.click();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-hidden", "true");
  await abrir.click();
  await menu.getByRole("link", { name: "Perguntas" }).click();
  await expect(menu).toHaveAttribute("aria-hidden", "true");
  await page.waitForTimeout(1800);
  const topo = await page.evaluate(() => document.getElementById("perguntas")!.getBoundingClientRect().top);
  expect(Math.abs(topo)).toBeLessThan(260);
});

test("perguntas abrem e fecham", async ({ page }) => {
  await page.goto("/");
  const q = page.getByRole("button", { name: "O visagismo também vale para a barba?" });
  await q.scrollIntoViewIfNeeded();
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "true");
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "false");
});

test("portfólio troca o ângulo da foto", async ({ page }) => {
  await page.goto("/");
  const ficha = page.locator("#portfolio article").first();
  await ficha.scrollIntoViewIfNeeded();
  await ficha.getByRole("button", { name: "Perfil" }).click();
  await expect(ficha.getByRole("button", { name: "Perfil" })).toHaveAttribute("aria-pressed", "true");
});

test("links de agendamento apontam para o WhatsApp do Reinaldo e a agenda da Barbearia Clube", async ({ page }) => {
  await page.goto("/");
  const whats = await page.locator('a[href^="https://wa.me/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
  expect(whats.length).toBeGreaterThan(3);
  for (const h of whats) expect(h).toMatch(/^https:\/\/wa\.me\/5541995118958\?text=/);
  await expect(page.locator('a[href="https://barberosagenda.com.br/barbeariaclube"]').first()).toBeAttached();
});

test("arquivos de SEO e imagens respondem", async ({ request }) => {
  for (const url of ["/sitemap.xml", "/robots.txt", "/manifest.webmanifest", "/og-image.jpg", "/icon.svg", "/img/reinaldo-900.webp", "/img/p1-frente-800.avif"]) {
    expect((await request.get(url)).status(), url).toBe(200);
  }
});

test("página 404 própria", async ({ page }) => {
  await page.goto("/404.html");
  await expect(page.getByRole("heading", { name: "Esta página saiu da proporção." })).toBeVisible();
});
