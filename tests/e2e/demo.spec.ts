import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("fluxo da home aos favoritos e fonte oficial", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "Estágios", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Encontre seu próximo passo.",
  );
  await page
    .getByRole("navigation", { name: "Navegação principal" })
    .getByRole("link", { name: "Oportunidades" })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Explore oportunidades",
  );
  await page.getByRole("searchbox").fill("ATENDIMÉNTO");
  await page.getByRole("button", { name: "Buscar", exact: true }).click();
  await page.getByLabel("Modalidade").selectOption("online");
  await expect(
    page.getByRole("status").filter({ hasText: "1 oportunidade encontrada" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/q=ATENDIM/);
  await page
    .getByRole("link", {
      name: "Ver detalhes de Qualidade no atendimento ao cliente",
    })
    .click();
  await expect(page.getByRole("heading", { name: "Requisitos" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Acessar fonte oficial" }),
  ).toHaveAttribute("href", /^https:\/\/loja.sebrae.com.br\//);
  await page.getByRole("button", { name: "Salvar nos favoritos" }).click();
  await expect(
    page.getByRole("button", { name: "Salvar nos favoritos" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "Favoritos", exact: true }).click();
  await expect(page).toHaveURL(/\/favoritos\/$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Favoritos" }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Qualidade no atendimento ao cliente" }),
  ).toBeVisible();
  await page
    .getByRole("button", {
      name: "Favorito: Qualidade no atendimento ao cliente",
    })
    .click();
  await expect(
    page.getByRole("heading", { name: "Nenhum favorito por enquanto" }),
  ).toBeVisible();
});
test("busca, links compartilháveis, voltar e 404", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox").fill("sem correspondência");
  await page.getByRole("button", { name: "Buscar", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Nenhuma oportunidade encontrada" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(page.getByRole("article")).toHaveCount(9);
  await page.goBack();
  await expect(
    page.getByRole("heading", { name: "Nenhuma oportunidade encontrada" }),
  ).toBeVisible();
  const response = await page.goto("/oportunidades/ausente/");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Página não encontrada" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Abrir catálogo" }).click();
  await expect(
    page.getByRole("heading", { name: "Explore oportunidades" }),
  ).toBeVisible();
});
test("teclado e compartilhamento com cópia manual", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: undefined,
    }),
  );
  await page.goto("/oportunidades/escola-virtual/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Ir para o conteúdo" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.getByRole("button", { name: "Copiar link" }).click();
  await expect(
    page.getByRole("textbox", { name: "Link da oportunidade" }),
  ).toHaveValue(/\/oportunidades\/escola-virtual\/$/);
  await expect(page.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
    "href",
    /^https:\/\/wa.me\/\?text=/,
  );
});
test("favoritos funcionam em memória com armazenamento bloqueado", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("blocked");
      },
    }),
  );
  await page.goto("/oportunidades/escola-virtual/");
  await page.getByRole("button", { name: "Salvar nos favoritos" }).click();
  await expect(
    page.getByText(
      "Favoritos disponíveis apenas enquanto esta página estiver aberta.",
    ),
  ).toBeVisible();
  await page.getByRole("link", { name: "Favoritos", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Cursos da Escola Virtual" }),
  ).toBeVisible();
});
test("usa cópia e Web Share quando o navegador oferece suporte", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (url: string) =>
          sessionStorage.setItem("copied-url", url),
      },
    });
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: async (data: ShareData) =>
        sessionStorage.setItem("shared-data", JSON.stringify(data)),
    });
  });
  await page.goto("/oportunidades/exemplo-bolsa/");
  await expect(
    page.getByText("Exemplo fictício", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Acessar fonte oficial" }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Copiar link" }).click();
  await expect(page.getByText("Link copiado.", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => sessionStorage.getItem("copied-url"))).toBe(
    page.url(),
  );
  await page.getByRole("button", { name: "Compartilhar", exact: true }).click();
  await expect(
    page.getByText("Link compartilhado.", { exact: true }),
  ).toBeVisible();
  expect(
    JSON.parse(
      (await page.evaluate(() => sessionStorage.getItem("shared-data"))) ??
        "{}",
    ),
  ).toMatchObject({
    title: "Bolsa para formação em tecnologia",
    url: page.url(),
  });
});

for (const width of [320, 375, 768, 1024, 1440]) {
  test("sem overflow horizontal a " + width + " px", async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const route of [
      "/",
      "/oportunidades/",
      "/oportunidades/escola-virtual/",
      "/orientacao/",
      "/favoritos/",
      "/sobre/",
      "/privacidade/",
      "/erro/",
    ]) {
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        route,
      ).toBeTruthy();
    }
  });
}
for (const route of [
  "/",
  "/oportunidades/",
  "/oportunidades/escola-virtual/",
  "/orientacao/",
  "/favoritos/",
  "/sobre/",
  "/privacidade/",
  "/erro/",
]) {
  test("axe " + route, async ({ page }) => {
    await page.goto(route);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  });
}
