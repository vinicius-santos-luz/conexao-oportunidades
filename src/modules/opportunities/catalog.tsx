"use client";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import {
  categories,
  costs,
  modalities,
  statuses,
  experiences,
  effectiveStatus,
  today,
  type Opportunity,
} from "./domain";
import { search, filterKeys, type Filters } from "./search";
import { OpportunityCard } from "../../components/card";
import { useFavorites } from "../favorites/provider";

const subscribe = (listener: () => void) => {
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
};
const getQuery = () => location.search;
const getServerQuery = () => "";
const keys = ["q", ...filterKeys] as const;
export function Catalog({
  items,
  buildDate,
}: {
  items: readonly Opportunity[];
  buildDate: string;
}) {
  const query = useSyncExternalStore(subscribe, getQuery, getServerQuery);
  const date = useSyncExternalStore(subscribe, today, () => buildDate);
  const params = new URLSearchParams(query),
    filters: Filters = {};
  const options = {
    category: categories,
    modality: modalities,
    location: Object.fromEntries(
      [...new Set(items.map((item) => item.location))]
        .sort((a, b) => a.localeCompare(b, "pt-BR"))
        .map((value) => [value, value]),
    ),
    cost: costs,
    status: statuses,
    experience: experiences,
  };
  for (const key of keys) {
    const value = params.get(key);
    if (value && (key === "q" || Object.hasOwn(options[key], value)))
      filters[key] = value;
  }
  const searchInput = useRef<HTMLInputElement>(null);
  const appliedQuery = filters.q ?? "";
  useEffect(() => {
    if (searchInput.current) searchInput.current.value = appliedQuery;
  }, [appliedQuery]);
  function update(next: Filters) {
    const params = new URLSearchParams();
    for (const key of keys) {
      const value = next[key];
      if (value) params.set(key, value);
    }
    if (params.toString() === location.search.slice(1)) return;
    history.pushState(
      null,
      "",
      location.pathname + (params.size ? "?" + params.toString() : ""),
    );
    window.dispatchEvent(new Event("popstate"));
  }
  const results = search(items, filters, date);
  const labels = {
    category: "Categoria",
    modality: "Modalidade",
    location: "Localidade",
    cost: "Gratuidade",
    status: "Status",
    experience: "Experiência",
  };
  return (
    <div className="catalog-layout">
      <form
        className="filters"
        action="/oportunidades/"
        onSubmit={(event) => {
          event.preventDefault();
          update({
            ...filters,
            q: String(new FormData(event.currentTarget).get("q") ?? "").trim(),
          });
        }}
      >
        <h2>
          <SlidersHorizontal size={19} aria-hidden="true" /> Filtros
        </h2>
        <label htmlFor="catalog-query">Pesquisar oportunidades</label>
        <input
          ref={searchInput}
          id="catalog-query"
          type="search"
          name="q"
          placeholder="Ex.: curso de tecnologia"
          defaultValue={filters.q}
        />
        {filterKeys.map((key) => (
          <label key={key}>
            {labels[key]}
            <select
              name={key}
              value={filters[key] ?? ""}
              onChange={(event) => {
                const form = event.currentTarget.form;
                update({
                  ...filters,
                  [key]: event.target.value,
                  q: form
                    ? String(new FormData(form).get("q") ?? "").trim()
                    : filters.q,
                });
              }}
            >
              <option value="">Todos</option>
              {Object.entries(options[key]).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        ))}
        <button className="button primary" type="submit">
          <Search size={17} aria-hidden="true" /> Buscar
        </button>
        <button
          className="button secondary"
          type="button"
          onClick={() => {
            if (searchInput.current) searchInput.current.value = "";
            update({});
          }}
        >
          Limpar filtros
        </button>
      </form>
      <section aria-labelledby="results-title">
        <h2 id="results-title">Resultados</h2>
        <p role="status" className="result-count">
          {results.length === 1
            ? "1 oportunidade encontrada"
            : results.length + " oportunidades encontradas"}
        </p>
        {results.length ? (
          <div className="grid cards">
            {results.map((item) => (
              <OpportunityCard
                key={item.id}
                item={item}
                status={effectiveStatus(item, date)}
              />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>Nenhuma oportunidade encontrada</h3>
            <p>Tente outro termo ou limpe os filtros.</p>
          </div>
        )}
      </section>
    </div>
  );
}
export function SavedCatalog({
  items,
  buildDate,
}: {
  items: readonly Opportunity[];
  buildDate: string;
}) {
  const { ids } = useFavorites();
  const date = useSyncExternalStore(subscribe, today, () => buildDate);
  const saved = search(
    items.filter((item) => ids.includes(item.id)),
    {},
    date,
  );
  return (
    <>
      <p role="status">
        {saved.length === 1
          ? "1 oportunidade salva"
          : saved.length + " oportunidades salvas"}
      </p>
      {saved.length ? (
        <div className="grid cards">
          {saved.map((item) => (
            <OpportunityCard
              key={item.id}
              item={item}
              status={effectiveStatus(item, date)}
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h3>Nenhum favorito por enquanto</h3>
          <p>
            Use o botão de favorito nas oportunidades que quiser consultar
            depois.
          </p>
          <Link className="button primary" href="/oportunidades/">
            Explorar catálogo
          </Link>
        </div>
      )}
    </>
  );
}
