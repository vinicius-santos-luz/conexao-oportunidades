import Link from "next/link";
export default function NotFound() {
  return (
    <section className="wrap section missing">
      <p className="eyebrow">ERRO 404</p>
      <h1>Página não encontrada</h1>
      <p>Confira o endereço ou encontre novas oportunidades no catálogo.</p>
      <div className="actions">
        <Link className="button primary" href="/">
          Ir para o início
        </Link>
        <Link className="button secondary" href="/oportunidades/">
          Abrir catálogo
        </Link>
      </div>
    </section>
  );
}
