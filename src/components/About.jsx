export default function About() {
  return (
    <section id="about" className="py-[5.5rem] border-b border-line">
      <div className="max-w-[1080px] mx-auto px-8 grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-14 items-start">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-3">Motivation</div>
          <h2 className="font-display font-semibold text-2xl sm:text-3xl mb-6">
            Why space science, why now
          </h2>
          <p className="font-display text-starlight text-lg font-normal mb-4">
            My interest in space science began in Grade 3, when I first learned
            about Galileo Galilei — his curiosity and willingness to challenge
            established ideas set something in motion that never really
            stopped.
          </p>
          <p className="text-starlight-dim mb-4">
            Mathematics is the language through which nature reveals its
            deepest laws, and solving problems in it is what pulled me toward
            physics and cosmology. My long-term goal is a PhD in quantum
            mechanics, contributing to theoretical research through
            mathematical models of the universe's origin and evolution.
          </p>
          <p className="text-starlight-dim">
            Outside the classroom, I read scientific articles, follow
            developments in astronomy, and keep learning independently —
            habits that have shaped how I approach every project below.
          </p>
        </div>

        <div>
          <Stat num="Top 3" label="Consistent class rank, Grade 11–12, out of 50 students" />
          <Stat
            num="2nd"
            label="Place, final Web Development & Design competition, presented to the Ministry of Education"
          />
          <Stat num="3" label="STEM training programs completed at Debre Tabor University" />
        </div>
      </div>
    </section>
  )
}

function Stat({ num, label }) {
  return (
    <div className="bg-void-card border border-line rounded-lg px-6 py-5 mb-4">
      <div className="font-display text-3xl text-gold leading-none">{num}</div>
      <div className="text-xs text-starlight-dim mt-2">{label}</div>
    </div>
  )
}
