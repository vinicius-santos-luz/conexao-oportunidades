import Link from "next/link";
import {
  ArrowRight,
  Search,
  ArrowUpRight,
  BookOpen,
  Compass,
  ExternalLink,
} from "lucide-react";
import {
  categories,
  effectiveStatus,
  today,
} from "../modules/opportunities/domain";
import { opportunities } from "../modules/opportunities/repository";
import { OpportunityCard } from "../components/card";
import { categoryIcons } from "../components/categories";
import { guides } from "../modules/career-guidance/guides";
export default function Home() {
  const items = opportunities.list().filter((item) => item.featured);
  const date = today();
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <p className="eyebrow hero-label">
              <span /> EDUCAÇÃO E CARREIRA
            </p>
            <h1>
              Encontre seu
              <br /> <em>próximo passo.</em>
            </h1>
            <p className="hero-copy">
              Cursos, vagas e orientação para jovens que querem aprender,
              começar a trabalhar ou descobrir novos caminhos.
            </p>
            <form className="hero-search" action="/oportunidades/">
              <label className="sr-only" htmlFor="home-search">
                Pesquisar oportunidades
              </label>
              <Search size={21} aria-hidden="true" />
              <input
                id="home-search"
                name="q"
                type="search"
                placeholder="Ex.: curso, estágio, tecnologia"
              />
              <button className="button primary" type="submit">
                Buscar <ArrowRight size={18} aria-hidden="true" />
              </button>
            </form>
            <p className="hero-link">
              <Link href="/oportunidades/">
                Ver todas as oportunidades{" "}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <svg viewBox="0 0 480 370" fill="none">
              <defs>
                <pattern
                  id="dots"
                  width="17"
                  height="17"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1.1" fill="#8590e0" opacity=".48" />
                </pattern>
              </defs>
              <rect
                x="218"
                y="27"
                width="234"
                height="275"
                rx="28"
                fill="url(#dots)"
              />
              <circle
                cx="274"
                cy="175"
                r="143"
                fill="#262b66"
                stroke="#525caa"
              />
              <circle
                cx="274"
                cy="175"
                r="111"
                stroke="#6571bd"
                strokeDasharray="5 8"
              />
              <path
                d="M41 315c95-9 104-66 176-90 76-26 129-65 169-150"
                stroke="#9ba7ff"
                strokeWidth="3"
                strokeDasharray="5 9"
              />
              <path
                d="M317 181l-48 106-26-70-70-26 106-48 69-31-31 69Z"
                fill="#a9efd6"
                stroke="#121634"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path d="M243 217l105-105" stroke="#121634" strokeWidth="4" />
              <circle cx="385" cy="76" r="8" fill="#a9efd6" />
              <circle cx="81" cy="302" r="7" fill="#a9efd6" />
              <path
                d="M131 69v34m-17-17h34m248 171v32m-16-16h32"
                stroke="#c9ceff"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <g transform="rotate(-9 132 169)">
                <rect
                  x="89"
                  y="130"
                  width="90"
                  height="78"
                  rx="16"
                  fill="#464ed0"
                />
                <path
                  d="m104 160 30-13 30 13-30 13-30-13Zm14 6v15c10 8 22 8 32 0v-15m14-6v19"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </g>
              <g transform="rotate(12 361 304)">
                <rect
                  x="325"
                  y="270"
                  width="73"
                  height="68"
                  rx="15"
                  fill="#e2e5ff"
                />
                <rect
                  x="342"
                  y="291"
                  width="39"
                  height="27"
                  rx="4"
                  stroke="#333bb6"
                  strokeWidth="3"
                />
                <path
                  d="M353 291v-5h17v5m-28 10c12 8 27 8 39 0"
                  stroke="#333bb6"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </div>
        </div>
      </section>
      <section className="wrap section" aria-labelledby="categories-title">
        <div className="section-heading">
          <div>
            <h2 id="categories-title">Explore por categoria</h2>
            <p>Encontre oportunidades de acordo com o que você procura.</p>
          </div>
        </div>
        <ul className="category-list">
          {Object.entries(categories).map(([key, label]) => {
            const Icon = categoryIcons[key as keyof typeof categories];
            return (
              <li key={key}>
                <Link href={"/oportunidades/?category=" + key}>
                  <span className={"tile " + key}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="section tinted" aria-labelledby="featured-title">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PARA COMEÇAR</p>
              <h2 id="featured-title">Oportunidades em destaque</h2>
            </div>
            <Link className="text-link" href="/oportunidades/">
              Ver catálogo <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid cards">
            {items.map((item) => (
              <OpportunityCard
                key={item.id}
                item={item}
                status={effectiveStatus(item, date)}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="section-heading">
          <h2>Como funciona</h2>
        </div>
        <div className="grid steps">
          <div>
            <Search aria-hidden="true" />
            <h3>Encontre uma oportunidade</h3>
            <p>Pesquise por tema ou use os filtros para refinar a busca.</p>
          </div>
          <div>
            <BookOpen aria-hidden="true" />
            <h3>Confira os detalhes</h3>
            <p>Veja requisitos, modalidade e prazo antes de decidir.</p>
          </div>
          <div>
            <ExternalLink aria-hidden="true" />
            <h3>Acesse a fonte oficial</h3>
            <p>
              Confirme as condições e faça sua inscrição com a organização
              responsável.
            </p>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ORIENTAÇÃO PROFISSIONAL</p>
              <h2>Prepare-se para o próximo passo</h2>
            </div>
            <Link className="text-link" href="/orientacao/">
              Todos os guias <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid steps">
            {guides.slice(0, 3).map((guide) => (
              <Link
                className="guide-link"
                key={guide.id}
                href={"/orientacao/#" + guide.id}
              >
                <Compass size={22} aria-hidden="true" />
                <span>{guide.title}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
