export const storageKey = "conexao-oportunidades:favorites";
export function parseFavorites(value: string | null): string[] {
  try {
    const parsed: unknown = JSON.parse(value ?? "[]");
    return Array.isArray(parsed)
      ? [
          ...new Set(
            parsed.filter(
              (id): id is string =>
                typeof id === "string" && /^[a-z0-9-]+$/.test(id),
            ),
          ),
        ]
      : [];
  } catch {
    return [];
  }
}
export function toggleFavorite(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id];
}
