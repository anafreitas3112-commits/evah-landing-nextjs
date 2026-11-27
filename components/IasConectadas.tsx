// 27/11/2026: o mundo Evah completo (todas as soluções), no lugar das 6 IAs.
type Item = { n: string; d: string; breve?: boolean };

const grupos: { t: string; itens: Item[] }[] = [
  {
    t: "As IAs que vendem com a equipe",
    itens: [
      { n: "Evah Atendimento", d: "Atende os leads no WhatsApp na hora, acolhe, qualifica, mostra resultados reais e agenda a avaliação." },
      { n: "Evah Consultora", d: "Uma consultora de vendas para cada pessoa da equipe: indicadores, plano de ação do dia e meta acompanhada." },
      { n: "Evah Renovação", d: "Para a equipe de maca: quem está terminando o pacote, quem disse \"vou pensar\" e o que oferecer." },
      { n: "Evah Recuperadora", d: "Traz de volta quem sumiu, faltou ou não comprou, em ritmo seguro, comparando qual mensagem dá mais retorno." },
      { n: "Evah Mkt", d: "Monta campanhas e disparos com a sua aprovação, compara resultados e cruza cada anúncio com a venda." },
      { n: "Evah Grupo", d: "Planeja, posta com a sua aprovação e conversa com as clientes no grupo VIP." },
      { n: "Evah Indicações", d: "Quem chega indicada vai direto para a pessoa certa, com a origem registrada." },
      { n: "Evah Confirmação", d: "Lembra, confirma e remarca as avaliações para a agenda ter menos faltas." },
      { n: "Evah Pós-venda", d: "Acompanha quem comprou, com dicas, retornos, pesquisa de satisfação e pedido de indicação.", breve: true },
    ],
  },
  {
    t: "O app da equipe",
    itens: [
      { n: "App da equipe", d: "Chat de todos os números num lugar só, funil, agenda, tarefas, vendas e indicadores. Todo número abre a lista por trás dele." },
      { n: "Discador pelo app", d: "Liga pelo número da clínica, grava e registra sozinho quem ligou, quando e se a cliente atendeu." },
      { n: "Anúncios × vendas", d: "Mostra de qual anúncio veio cada lead e devolve para a Meta quem agendou, veio e comprou." },
    ],
  },
  {
    t: "Para redes",
    itens: [
      { n: "Evah ADM", d: "A rede inteira num painel: unidades comparadas, migração com checklist, números e custos de cada unidade." },
    ],
  },
];

export default function IasConectadas() {
  return (
    <section id="ias" className="bg-[var(--ink-950)] text-[var(--ink-25)] scroll-mt-24">
      <div className="max-w-content mx-auto px-4 md:px-8 py-20 md:py-24 flex flex-col items-center">
        <div className="font-mono text-xs uppercase tracking-wide text-[var(--green-300)]">O mundo Evah</div>
        <h2 className="font-display font-bold text-[30px] md:text-[38px] text-center mt-2 leading-tight">IAs e um app trabalhando junto com a sua equipe</h2>
        <p className="text-center text-[var(--ink-300)] max-w-[640px] mt-3 leading-relaxed">
          Cada Evah cuida de uma parte da venda e passa o que sabe para as outras. Comece por uma e
          acrescente as próximas quando os números mostrarem o caminho.
        </p>
        <div className="mt-10 w-32 h-32 rounded-full flex flex-col items-center justify-center font-display font-bold text-xl text-white shadow-[0_0_60px_rgba(43,212,154,.45)]" style={{ background: "radial-gradient(circle,#2bd49a,#0f6b4f)" }}>
          <span className="text-[11px] tracking-wide font-semibold">CONSULTORA IA</span>Evah
        </div>
        <div className="w-px h-8 bg-[var(--green-300)] opacity-50" />
        {grupos.map((g) => (
          <div key={g.t} className="w-full mt-6">
            <div className="font-mono text-xs uppercase tracking-wide text-[var(--green-300)] mb-3">{g.t}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {g.itens.map((x) => (
                <div key={x.n} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="font-display font-bold text-lg text-white">{x.n}</div>
                    {x.breve && <span className="text-[11px] font-semibold rounded-full px-2 py-0.5 bg-white/10 text-[var(--green-300)]">em breve</span>}
                  </div>
                  <p className="text-sm text-[var(--ink-300)] mt-1.5 leading-relaxed">{x.d}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
