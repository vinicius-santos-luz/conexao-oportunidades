import { Catalog } from "../../modules/opportunities/catalog";
import { opportunities } from "../../modules/opportunities/repository";
import { today } from "../../modules/opportunities/domain";
export const metadata = { title: "Oportunidades" };
export default function Page() {
  return (
    <>
      <section className="page-band">
        <div className="wrap">
          <p className="eyebrow">CATÁLOGO</p>
          <h1>Explore oportunidades</h1>
          <p>
            Encontre cursos, vagas e programas. Confirme os detalhes nas fontes
            oficiais.
          </p>
        </div>
      </section>
      <div className="wrap section">
        <Catalog items={opportunities.list()} buildDate={today()} />
      </div>
    </>
  );
}
