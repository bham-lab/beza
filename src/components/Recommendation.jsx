export default function Recommendation() {
  return (
    <section id="recommendation" className="py-[5.5rem] border-b border-line">
      <div className="max-w-[1080px] mx-auto px-8">
        <div className="max-w-xl mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-3">In Their Words</div>
          <h2 className="font-display font-semibold text-2xl sm:text-3xl">Letter of recommendation</h2>
        </div>

        <figure className="relative bg-gradient-to-br from-void-card to-void-soft border border-line rounded-2xl p-8 sm:p-12">
          <span
            aria-hidden="true"
            className="absolute top-3 left-8 font-display text-8xl text-gold opacity-30 leading-none select-none"
          >
            &ldquo;
          </span>
          <blockquote className="relative z-10 font-display italic text-xl sm:text-[1.3rem] font-normal max-w-2xl">
            Among the many talented students I have encountered, Bezakulu
            stands out as an exceptional individual — through her academic
            excellence, confidence, leadership, professionalism, and
            commitment to continuous growth.
          </blockquote>
          <figcaption className="mt-6 text-sm text-starlight-dim">
            <b className="text-starlight">Eyaya Admasu</b> — English Language
            Teacher, Department of English Language, Tewodros II Secondary
            School (15+ years teaching experience)
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
