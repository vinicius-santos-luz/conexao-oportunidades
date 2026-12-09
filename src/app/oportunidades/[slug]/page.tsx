import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { opportunities } from "../../../modules/opportunities/repository";
import {
  categories,
  costs,
  displayDate,
  experiences,
  modalities,
  today,
} from "../../../modules/opportunities/domain";
import { LiveStatus } from "../../../components/status";
import { FavoriteButton } from "../../../modules/favorites/provider";
import { Share } from "../../../components/share";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return opportunities.list().map((item) => ({ slug: item.slug }));
}
export async function generateMetadata({ params }: Props) {
  const item = opportunities.bySlug((await params).slug);
  return { title: item?.title ?? "Oportunidade indisponível" };
}
export default async function Page({ params }: Props) {
  const item = opportunities.bySlug((await params).slug);
  if (!item) notFound();
  return (
    <>
      <div className="page-band">
        <div className="wrap">
          <Link className="text-link" href="/oportunidades/">
            <ArrowLeft size={17} aria-hidden="true" /> Catálogo
          </Link>
          <p className="eyebrow detail-category">{categories[item.category]}</p>
          <h1>{item.title}</h1>
          <p>{item.organization}</p>
          <div className="badges">
            {item.isDemonstration ? (
              <span className="badge demo">Exemplo fictício</span>
            ) : (
              <LiveStatus item={item} buildDate={today()} />
            )}
            <span className="badge neutral">{costs[item.cost]}</span>
          </div>
        </div>
      </div>
      <div className="wrap section detail-layout">
        <div>
          <section className="detail-box">
            <h2>Sobre a oportunidade</h2>
            <p>{item.description}</p>
            <h3>Público-alvo</h3>
            <p>{item.targetAudience}</p>
            <h3>Requisitos</h3>
            <ul className="bullets">
              {item.requirements.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
          </section>
          <section className="detail-box">
            <h2>Como participar</h2>
            <p>{item.instructions}</p>
            {item.sourceUrl && (
              <>
                <p>
                  Os requisitos, prazos e condições podem mudar. Confirme as
                  informações com a organização responsável.
                </p>
                <a
                  className="button primary"
                  href={item.sourceUrl}
                  rel="noreferrer"
                >
                  Acessar fonte oficial{" "}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </>
            )}
          </section>
        </div>
        <aside aria-label="Informações e ações">
          <section className="detail-box">
            <h2>Informações</h2>
            <dl>
              <dt>Modalidade</dt>
              <dd>{modalities[item.modality]}</dd>
              <dt>Localidade</dt>
              <dd>{item.location}</dd>
              <dt>Experiência</dt>
              <dd>{experiences[item.experience]}</dd>
              <dt>
                {item.isDemonstration && item.applicationDeadline
                  ? "Prazo ilustrativo"
                  : "Prazo"}
              </dt>
              <dd>{displayDate(item.applicationDeadline)}</dd>
              <dt>Última verificação</dt>
              <dd>{displayDate(item.lastVerifiedAt)}</dd>
            </dl>
            <FavoriteButton id={item.id} title={item.title} expanded />
          </section>
          <Share title={item.title} slug={item.slug} />
        </aside>
      </div>
    </>
  );
}
