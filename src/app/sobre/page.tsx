export const metadata = { title: "Sobre o projeto" };
export default function Page() {
  return (
    <>
      <div className="page-band">
        <div className="wrap">
          <h1>Sobre o projeto</h1>
          <p>
            Conexão Oportunidades é um projeto acadêmico independente em fase de
            validação.
          </p>
        </div>
      </div>
      <div className="wrap section reading">
        <section className="detail-box">
          <h2>Para quem e com que finalidade</h2>
          <p>
            A plataforma reúne fontes de formação e emprego para facilitar a
            busca de jovens de comunidades periféricas. O projeto investiga
            quais informações ajudam a encontrar e avaliar oportunidades.
          </p>
        </section>
        <section className="detail-box">
          <h2>Contexto acadêmico</h2>
          <p>
            Iniciativa desenvolvida para Projeto de Extensão I do Bacharelado em
            Sistemas de Informação da Anhanguera, no Programa de Contexto à
            Comunidade.
          </p>
        </section>
        <section className="detail-box">
          <h2>Fase atual e possibilidades</h2>
          <p>
            O catálogo é mantido manualmente e inclui exemplos fictícios
            identificados. Inscrições, seleção e atualização das ofertas são
            responsabilidade das fontes oficiais.
          </p>
          <p>
            Há intenção de apresentar o MVP ao Movimento Conexão Favela para
            ouvir necessidades e avaliar uma possível colaboração. A iniciativa
            segue independente enquanto não houver parceria formal.
          </p>
        </section>
      </div>
    </>
  );
}
