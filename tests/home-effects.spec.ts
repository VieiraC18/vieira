import { expect, test, type Page } from "@playwright/test";

const stages = [
  "Pedido recebido",
  "Assunto identificado",
  "Equipe avisada",
  "Painel atualizado",
];

async function checkOrder(page: Page, index: number) {
  const demo = page.locator("#oficina-simulacao");
  await expect(demo).toContainText(stages[index]);
  await expect(demo).toContainText("Preciso revisar os freios");
  await expect(demo).toContainText("Dados fictícios");
  for (const [step, text] of [
    "Orçamento de oficina",
    "Aviso simulado enviado à equipe",
    "Novo",
  ].entries()) {
    await expect(demo.getByText(text, { exact: true })).toHaveCount(
      index > step ? 1 : 0,
    );
  }
}

test("Vitrine percorre os serviços com teclado e controles", async ({
  page,
}) => {
  await page.goto("/#servicos");
  const section = page.locator("#servicos");
  const active = section.locator('[data-position="0"] a');
  const next = section.getByRole("button", { name: "Próximo" });
  await next.focus();
  await page.keyboard.press("ArrowRight");
  await expect(active).toHaveAttribute("href", "/dados");
  await expect(next).toBeFocused();
  await next.click();
  await expect(active).toHaveAttribute("href", "/servicos");
  await section.getByRole("button", { name: "Anterior" }).click();
  await page.keyboard.press("ArrowLeft");
  await expect(active).toHaveAttribute("href", "/automacao");
});

test("A rolagem avança e desfaz cada mudança no pedido da oficina", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const items = page.locator("#integracoes ol li");
  for (const index of [0, 1, 2, 3, 2, 1, 0]) {
    await items
      .nth(index)
      .evaluate((item) =>
        item.scrollIntoView({ block: "center", behavior: "instant" }),
      );
    await checkOrder(page, index);
  }
});

for (const width of [390, 1440]) {
  test(`Etapas manuais e sem overflow em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({
      reducedMotion: width === 390 ? "no-preference" : "reduce",
    });
    await page.goto("/#integracoes");
    const buttons = page.locator("#integracoes ol button");
    for (const index of [0, 1, 2, 3]) {
      await buttons.nth(index).click();
      await checkOrder(page, index);
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(width);
    }
  });
}
