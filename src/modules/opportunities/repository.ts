import data from "../../data/opportunities.json";
import { validateOpportunities, type Opportunity } from "./domain";

export interface OpportunityRepository {
  list(): readonly Opportunity[];
  bySlug(slug: string): Opportunity | undefined;
}
function localRepository(data: unknown): OpportunityRepository {
  validateOpportunities(data);
  return {
    list: () => data,
    bySlug: (slug) => data.find((item) => item.slug === slug),
  };
}
export const opportunities = localRepository(data);
