export default function VideoEvah() {
  return (
    <section id="video" className="bg-surface border-y border-border-subtle scroll-mt-24">
      <div className="max-w-content mx-auto px-4 md:px-8 py-16 md:py-20 grid md:grid-cols-[1fr_1.1fr] gap-10 md:gap-14 items-center">
        <video
          className="mx-auto w-full max-w-[340px] rounded-3xl shadow-xl bg-black"
          controls
          playsInline
          preload="none"
          poster="/video/mundo-evah-capa.jpg"
        >
          <source src="/video/mundo-evah.mp4" type="video/mp4" />
        </video>
        <div className="flex flex-col gap-4">
          <div className="font-mono text-xs uppercase tracking-wide text-accent-strong">O mundo Evah em 1 minuto</div>
          <h2 className="font-display font-bold text-[30px] md:text-[36px] text-text-primary leading-tight">
            Conheça cada Evah: do primeiro contato do lead até a gestão da rede
          </h2>
          <p className="text-text-secondary leading-relaxed">
            Atendimento, Consultora, Renovação, Recuperadora, Mkt, Grupo, Indicações, Confirmação, o discador e o app
            da equipe, e o painel da rede. Cada uma cuida de uma parte da venda, e todas trabalham junto com a sua equipe.
          </p>
          <p className="text-xs text-text-tertiary">Telas ilustrativas com dados fictícios.</p>
        </div>
      </div>
    </section>
  );
}
