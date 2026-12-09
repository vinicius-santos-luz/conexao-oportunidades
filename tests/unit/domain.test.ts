import { describe, expect, it } from "vitest";
import { opportunities } from "../../src/modules/opportunities/repository";
import {
  effectiveStatus,
  safeUrl,
  validDate,
  validateOpportunities,
  today,
} from "../../src/modules/opportunities/domain";
import { normalize, search } from "../../src/modules/opportunities/search";
import {
  parseFavorites,
  toggleFavorite,
} from "../../src/modules/favorites/storage";
const seed = opportunities.list();
describe("catálogo", () => {
  it("valida os dados locais", () =>
    expect(() => validateOpportunities(seed)).not.toThrow());
  it("rejeita ID e slug duplicados", () => {
    expect(() =>
      validateOpportunities([seed[0], { ...seed[1], id: seed[0].id }]),
    ).toThrow(/duplicado/);
    expect(() =>
      validateOpportunities([seed[0], { ...seed[1], slug: seed[0].slug }]),
    ).toThrow(/duplicado/);
  });
  it("rejeita campos incompletos, categorias inválidas, exemplos abertos e datas incoerentes", () => {
    for (const change of [
      { organization: " " },
      { category: "__proto__" },
      { sourceUrl: "javascript:alert(1)" },
      { isDemonstration: true, status: "open" },
      { status: "continuous", applicationDeadline: "2026-12-09" },
      { status: "open", applicationDeadline: "2026-12-07" },
      { lastVerifiedAt: "2026-02-30" },
    ]) {
      expect(() =>
        validateOpportunities([{ ...seed[0], ...change }]),
      ).toThrow();
    }
  });
  it("aceita HTTPS e rejeita links com protocolos, credenciais ou sintaxe insegura", () => {
    expect(safeUrl("https://www.gov.br/")).toBe(true);
    for (const url of [
      "javascript:alert(1)",
      "http://www.gov.br",
      "//www.gov.br",
      "https://gov.br@exemplo.com",
      "https://gov.br\\exemplo.com",
      "https://",
    ])
      expect(safeUrl(url)).toBe(false);
  });
  it("encerra após o dia do prazo no fuso de São Paulo", () => {
    const item = {
      ...seed[0],
      status: "open" as const,
      applicationDeadline: "2026-12-08",
    };
    expect(effectiveStatus(item, "2026-12-08")).toBe("open");
    expect(effectiveStatus(item, "2026-12-09")).toBe("closed");
    expect(today(new Date("2026-12-09T01:00:00.000Z"))).toBe("2026-12-08");
    expect(validDate("2024-02-29")).toBe(true);
    expect(validDate("2026-02-29")).toBe(false);
  });
  it("normaliza Unicode, maiúsculas, acentos e pontuação", () =>
    expect(normalize("  ESTÁGIO! . Cíêe ")).toBe("estagio ciee"));
  it("combina termos e filtros e trata resultados vazios", () => {
    expect(
      search(
        seed,
        { q: "CÍEE estágios!", category: "internship", location: "Sudeste" },
        "2026-12-08",
      ).map((item) => item.id),
    ).toEqual(["estagio-1"]);
    expect(search(seed, { q: "sem correspondência" })).toEqual([]);
    expect(search(seed, { q: "!?+" })).toHaveLength(seed.length);
    expect(
      search(seed, {
        q: "",
        modality: "online",
        cost: "free",
        status: "continuous",
        experience: "entry",
      }).map((item) => item.id),
    ).toEqual(["curso-2"]);
  });
  it("ordena destaques primeiro e usa ordem alfabética dentro do grupo", () => {
    expect(
      search(seed, {})
        .slice(0, 3)
        .map((item) => item.id),
    ).toEqual(["emprego-1", "curso-2", "curso-1"]);
  });
});
describe("favoritos", () => {
  it("trata JSON inválido, entradas estranhas e duplicatas", () => {
    expect(parseFavorites("{")).toEqual([]);
    expect(parseFavorites('"um"')).toEqual([]);
    expect(parseFavorites('["um",7,"um","<tag>"]')).toEqual(["um"]);
  });
  it("adiciona e remove preservando os demais identificadores", () => {
    expect(toggleFavorite(["um"], "dois")).toEqual(["um", "dois"]);
    expect(toggleFavorite(["um", "dois"], "um")).toEqual(["dois"]);
  });
});
