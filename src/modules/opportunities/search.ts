import { categories, effectiveStatus, today, type Opportunity } from "./domain";
export const filterKeys = [
  "category",
  "modality",
  "location",
  "cost",
  "status",
  "experience",
] as const;
export type Filters = Partial<
  Record<(typeof filterKeys)[number] | "q", string>
>;
export function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}
export function search(
  items: readonly Opportunity[],
  filters: Filters,
  date = today(),
) {
  const query = normalize(filters.q ?? "")
    .split(" ")
    .filter(Boolean);
  return items
    .filter((item) => {
      const text = normalize(
        [
          item.title,
          item.organization,
          categories[item.category],
          item.description,
          item.summary,
          ...item.tags,
        ].join(" "),
      );
      return (
        query.every((term) => text.includes(term)) &&
        filterKeys.every(
          (key) =>
            !filters[key] ||
            filters[key] ===
              (key === "status" ? effectiveStatus(item, date) : item[key]),
        )
      );
    })
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        a.title.localeCompare(b.title, "pt-BR"),
    );
}
