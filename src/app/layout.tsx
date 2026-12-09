import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Bookmark, Compass } from "lucide-react";
import { FavoritesProvider } from "../modules/favorites/provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Conexão Oportunidades",
    template: "%s | Conexão Oportunidades",
  },
  description:
    "Encontre cursos, vagas e orientação para dar o próximo passo na sua formação ou carreira.",
};
function Brand() {
  return (
    <Link className="brand" href="/">
      <span className="brand-mark">
        <Compass size={23} aria-hidden="true" />
      </span>
      <span>
        Conexão<span className="brand-accent"> Oportunidades</span>
      </span>
    </Link>
  );
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <FavoritesProvider>
          <a className="skip" href="#conteudo">
            Ir para o conteúdo
          </a>
          <header className="site-header">
            <div className="wrap header-inner">
              <Brand />
              <nav aria-label="Navegação principal">
                <Link href="/oportunidades/">Oportunidades</Link>
                <Link href="/orientacao/">Orientação</Link>
                <Link href="/sobre/">Sobre</Link>
                <Link className="nav-favorites" href="/favoritos/">
                  <Bookmark size={17} aria-hidden="true" /> Favoritos
                </Link>
              </nav>
            </div>
          </header>
          <main id="conteudo" tabIndex={-1}>
            {children}
          </main>
          <footer>
            <div className="wrap footer-inner">
              <div>
                <Brand />
                <p>Tecnologia que aproxima pessoas de oportunidades.</p>
                <p>Projeto acadêmico independente em fase de validação.</p>
              </div>
              <nav aria-label="Rodapé">
                <Link href="/sobre/">
                  Sobre o projeto <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/privacidade/">
                  Privacidade <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </nav>
            </div>
          </footer>
        </FavoritesProvider>
      </body>
    </html>
  );
}
