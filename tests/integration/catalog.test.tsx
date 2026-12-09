import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Catalog, SavedCatalog } from "../../src/modules/opportunities/catalog";
import { FavoritesProvider } from "../../src/modules/favorites/provider";
import { opportunities } from "../../src/modules/opportunities/repository";
import { storageKey } from "../../src/modules/favorites/storage";
import Detail from "../../src/app/oportunidades/[slug]/page";
const items = opportunities.list();
const buildDate = "2026-12-08";
afterEach(() => {
  cleanup();
  history.replaceState(null, "", "/");
  localStorage.clear();
});
it("renderiza o catálogo e aplica filtros combinados da URL", async () => {
  history.replaceState(null, "", "/?category=course&modality=online&cost=free");
  render(<Catalog items={items} buildDate={buildDate} />);
  expect(screen.getByRole("status").textContent).toBe(
    "2 oportunidades encontradas",
  );
  await userEvent.selectOptions(screen.getByLabelText("Status"), "continuous");
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(location.search).toContain("status=continuous");
});
it("informa busca vazia e permite limpar os filtros", async () => {
  history.replaceState(null, "", "/?q=sem-correspondencia");
  render(<Catalog items={items} buildDate={buildDate} />);
  expect(
    screen.getByRole("heading", { name: "Nenhuma oportunidade encontrada" }),
  ).toBeTruthy();
  await userEvent.click(screen.getByRole("button", { name: "Limpar filtros" }));
  expect(screen.getAllByRole("article")).toHaveLength(items.length);
});
it("renderiza requisitos e fonte oficial na página de detalhes", async () => {
  const detail = await Detail({
    params: Promise.resolve({ slug: "qualidade-no-atendimento" }),
  });
  render(detail);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "Qualidade no atendimento ao cliente",
  );
  expect(screen.getByRole("heading", { name: "Requisitos" })).toBeTruthy();
  expect(
    screen
      .getByRole("link", { name: "Acessar fonte oficial" })
      .getAttribute("href"),
  ).toMatch(/^https:\/\/loja.sebrae.com.br\//);
});
it("recupera armazenamento corrompido e mantém a lista sincronizada", async () => {
  localStorage.setItem(storageKey, "{");
  render(
    <FavoritesProvider>
      <div data-testid="catalog">
        <Catalog items={items} buildDate={buildDate} />
      </div>
      <div data-testid="saved">
        <SavedCatalog items={items} buildDate={buildDate} />
      </div>
    </FavoritesProvider>,
  );
  const saved = within(screen.getByTestId("saved")),
    catalog = within(screen.getByTestId("catalog"));
  expect(saved.queryAllByRole("article")).toHaveLength(0);
  await userEvent.click(
    catalog.getByRole("button", { name: "Favorito: Cursos da Escola Virtual" }),
  );
  expect(saved.getAllByRole("article")).toHaveLength(1);
  await userEvent.click(
    saved.getByRole("button", { name: "Favorito: Cursos da Escola Virtual" }),
  );
  expect(saved.queryAllByRole("article")).toHaveLength(0);
});
