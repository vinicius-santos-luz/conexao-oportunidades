export const metadata = { title: "Privacidade" };
export default function Page() {
  return (
    <>
      <div className="page-band">
        <div className="wrap">
          <h1>Privacidade</h1>
          <p>
            Como esta versão usa o navegador e direciona para outros serviços.
          </p>
        </div>
      </div>
      <div className="wrap section reading">
        <section className="detail-box">
          <h2>Cadastro e dados pessoais</h2>
          <p>
            A aplicação dispensa cadastro e não recebe currículos, documentos ou
            outros dados pessoais. Não há ferramentas de análise de uso,
            publicidade ou rastreamento. Os filtros e a pesquisa aparecem no
            endereço da página e podem permanecer no histórico do navegador. Use
            apenas termos relacionados à oportunidade.
          </p>
        </section>
        <section className="detail-box">
          <h2>Favoritos no dispositivo</h2>
          <p>
            O navegador guarda apenas os identificadores das oportunidades
            salvas. Remova os itens na página Favoritos ou limpe os dados do
            site no navegador. Os favoritos não são sincronizados entre
            dispositivos.
          </p>
        </section>
        <section className="detail-box">
          <h2>Fontes oficiais e compartilhamento</h2>
          <p>
            Ao abrir uma fonte oficial ou escolher compartilhar, você usa
            serviços externos com regras próprias. Confira as condições e a
            política de privacidade antes de fornecer dados. A plataforma
            informa e direciona para esses serviços. Cada organização responde
            por suas inscrições e processos seletivos.
          </p>
        </section>
      </div>
    </>
  );
}
