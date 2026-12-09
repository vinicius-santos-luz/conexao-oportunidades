import { guides } from "../../modules/career-guidance/guides";
import { ArrowUpRight } from "lucide-react";
export const metadata = { title: "Orientação profissional" };
export default function Page() {
  return (
    <>
      <div className="page-band">
        <div className="wrap">
          <h1>Orientação profissional</h1>
          <p>
            Guias para estudar, buscar trabalho e se candidatar com mais
            segurança.
          </p>
        </div>
      </div>
      <div className="wrap section reading">
        <nav className="detail-box" aria-label="Nesta página">
          <h2>Guias</h2>
          <ul className="bullets">
            {guides.map((guide) => (
              <li key={guide.id}>
                <a className="text-link" href={"#" + guide.id}>
                  {guide.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {guides.map((guide) => (
          <section className="detail-box" key={guide.id} id={guide.id}>
            <h2>{guide.title}</h2>
            <ol className="numbered">
              {guide.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            {guide.source && (
              <a className="text-link" rel="noreferrer" href={guide.source}>
                {guide.sourceLabel}{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
