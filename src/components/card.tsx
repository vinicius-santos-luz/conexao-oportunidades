import Link from "next/link";
import { ArrowUpRight, MapPin, CalendarDays } from "lucide-react";
import {
  categories,
  costs,
  modalities,
  statuses,
  displayDate,
  type Opportunity,
} from "../modules/opportunities/domain";
import { FavoriteButton } from "../modules/favorites/provider";
import { categoryIcons } from "./categories";

export function OpportunityCard({
  item,
  status = item.status,
}: {
  item: Opportunity;
  status?: Opportunity["status"];
}) {
  const Icon = categoryIcons[item.category];
  return (
    <article className="card">
      <div className="card-top">
        <span className={"tile " + item.category}>
          <Icon size={22} aria-hidden="true" />
        </span>
        <FavoriteButton id={item.id} title={item.title} />
      </div>
      <p className="eyebrow">{categories[item.category]}</p>
      <h3>
        <Link href={"/oportunidades/" + item.slug + "/"}>{item.title}</Link>
      </h3>
      <p className="organization">{item.organization}</p>
      <p>{item.summary}</p>
      <div className="badges">
        {item.isDemonstration ? (
          <span className="badge demo">Exemplo fictício</span>
        ) : (
          <span className="badge">{statuses[status]}</span>
        )}
        <span className="badge neutral">{costs[item.cost]}</span>
      </div>
      <ul className="card-meta">
        <li>
          <MapPin size={15} aria-hidden="true" />
          {modalities[item.modality]} · {item.location}
        </li>
        {item.applicationDeadline && (
          <li>
            <CalendarDays size={15} aria-hidden="true" />
            {item.isDemonstration ? "Prazo ilustrativo" : "Prazo"}{" "}
            {displayDate(item.applicationDeadline)}
          </li>
        )}
      </ul>
      <p className="card-note">
        <strong>Requisitos.</strong> {item.requirements.join(" · ")}
      </p>
      {item.lastVerifiedAt && (
        <p className="card-note">
          Verificada em {displayDate(item.lastVerifiedAt)}
        </p>
      )}
      <div className="card-bottom">
        <Link
          href={"/oportunidades/" + item.slug + "/"}
          aria-label={"Ver detalhes de " + item.title}
        >
          Ver detalhes <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
        {item.sourceUrl && (
          <a
            href={item.sourceUrl}
            rel="noreferrer"
            aria-label={"Fonte oficial de " + item.title}
          >
            Fonte oficial
          </a>
        )}
      </div>
    </article>
  );
}
