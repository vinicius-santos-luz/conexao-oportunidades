import { SavedCatalog } from "../../modules/opportunities/catalog";
import { opportunities } from "../../modules/opportunities/repository";
import { today } from "../../modules/opportunities/domain";
export const metadata = { title: "Favoritos" };
export default function Page() {
  return (
    <>
      <div className="page-band">
        <div className="wrap">
          <h1>Favoritos</h1>
          <p>Consulte as oportunidades salvas neste navegador.</p>
        </div>
      </div>
      <section className="wrap section">
        <h2>Oportunidades salvas</h2>
        <SavedCatalog items={opportunities.list()} buildDate={today()} />
      </section>
    </>
  );
}
