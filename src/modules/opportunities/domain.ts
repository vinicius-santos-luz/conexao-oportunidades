export const categories = {
  course: "Cursos",
  job: "Empregos",
  internship: "Estágios",
  apprenticeship: "Jovem Aprendiz",
  scholarship: "Bolsas de estudo",
  event: "Eventos",
  mentorship: "Mentorias",
} as const;
export const modalities = {
  online: "Remota",
  onsite: "Presencial",
  hybrid: "Híbrida",
  unspecified: "Não informada",
} as const;
export const statuses = {
  open: "Aberta",
  closed: "Encerrada",
  continuous: "Fluxo contínuo",
  unverified: "Disponibilidade não confirmada",
} as const;
export const costs = {
  free: "Gratuita",
  paid: "Paga",
  unspecified: "Não informado",
} as const;
export const experiences = {
  entry: "Iniciante",
  some: "Com experiência",
  unspecified: "Não informado",
} as const;

export interface Opportunity {
  id: string;
  slug: string;
  title: string;
  organization: string;
  category: keyof typeof categories;
  description: string;
  summary: string;
  modality: keyof typeof modalities;
  location: string;
  requirements: string[];
  targetAudience: string;
  cost: keyof typeof costs;
  experience: keyof typeof experiences;
  applicationDeadline?: string;
  sourceUrl?: string;
  lastVerifiedAt?: string;
  status: keyof typeof statuses;
  tags: string[];
  featured: boolean;
  isDemonstration: boolean;
  instructions: string;
}
export function safeUrl(value: unknown): value is string {
  if (
    typeof value !== "string" ||
    !/^https:\/\//i.test(value) ||
    /[\s\\]/u.test(value)
  )
    return false;
  try {
    const url = new URL(value);
    return !!url.hostname && !url.username && !url.password;
  } catch {
    return false;
  }
}
export function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  const date = new Date(value);
  return !isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
export function today(date = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
export function effectiveStatus(
  item: Opportunity,
  date = today(),
): Opportunity["status"] {
  return item.applicationDeadline && item.applicationDeadline < date
    ? "closed"
    : item.status;
}
export function validateOpportunities(
  input: unknown,
): asserts input is Opportunity[] {
  if (!Array.isArray(input)) throw new Error("O catálogo deve ser uma lista.");
  const ids = new Set<string>(),
    slugs = new Set<string>();
  const required = [
    "id",
    "slug",
    "title",
    "organization",
    "description",
    "summary",
    "location",
    "targetAudience",
    "instructions",
  ];
  const nonempty = (value: unknown): value is string =>
    typeof value === "string" && value.trim().length > 0;
  for (const item of input) {
    if (
      !item ||
      typeof item !== "object" ||
      !required.every((key) => nonempty(item[key]))
    )
      throw new Error("Campo obrigatório inválido.");
    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) ||
      ids.has(item.id) ||
      slugs.has(item.slug)
    )
      throw new Error("ID ou slug inválido ou duplicado.");
    for (const [key, options] of Object.entries({
      category: categories,
      modality: modalities,
      status: statuses,
      cost: costs,
      experience: experiences,
    })) {
      if (typeof item[key] !== "string" || !Object.hasOwn(options, item[key]))
        throw new Error("Valor inválido: " + key);
    }
    for (const key of ["requirements", "tags"])
      if (
        !Array.isArray(item[key]) ||
        !item[key].length ||
        !item[key].every(nonempty)
      )
        throw new Error("Lista inválida: " + key);
    if (
      typeof item.featured !== "boolean" ||
      typeof item.isDemonstration !== "boolean"
    )
      throw new Error("Marcadores inválidos.");
    if (item.sourceUrl !== undefined && !safeUrl(item.sourceUrl))
      throw new Error("URL inválida.");
    for (const key of ["applicationDeadline", "lastVerifiedAt"])
      if (item[key] !== undefined && !validDate(item[key]))
        throw new Error("Data inválida: " + key);
    if (
      item.isDemonstration &&
      (item.status !== "unverified" ||
        item.sourceUrl !== undefined ||
        item.lastVerifiedAt !== undefined)
    )
      throw new Error("Exemplo fictício inconsistente.");
    if (!item.isDemonstration && (!item.sourceUrl || !item.lastVerifiedAt))
      throw new Error("Fonte e verificação obrigatórias.");
    if (
      (item.status === "continuous" && item.applicationDeadline) ||
      (item.status === "open" &&
        item.applicationDeadline &&
        item.applicationDeadline < item.lastVerifiedAt)
    )
      throw new Error("Status incompatível com prazo.");
    ids.add(item.id);
    slugs.add(item.slug);
  }
}
export function displayDate(date?: string) {
  return date ? date.split("-").reverse().join("/") : "Não informado";
}
