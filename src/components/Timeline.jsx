const items = [
  {
    when: '2023',
    title: 'STEM training — Debre Tabor University',
    body: "Completed Basic Computer Skills, HTML & CSS training with STEM Synergy, delivered to selected high school students, April–May 2023.",
  },
  {
    when: 'Dec 2024 – Mar 2025',
    title: 'Web programming & hydraulics/electronics training',
    body: "Completed Basic Web Programming, plus Basics of Hydraulics, Pneumatics, and Electronics — weekend training under the Girl's Big Camp Program with Debre Tabor University and Open Heart Dreams Organization.",
  },
  {
    when: 'Dec 2024 – Mar 2025',
    title: 'STEM Robotics training — 2nd Rank',
    body: 'Stood 2nd among trainees in the STEM Robotics Training Program at the Debre Tabor University STEM Center.',
  },
  {
    when: 'Grade 11–12',
    title: 'Team lead, Web Development & Design project',
    body: 'Coordinated the team, gathered information from the school administration, contributed to the site build, and presented the project to Ministry of Education and zonal education office representatives — finishing 2nd out of six teams.',
  },
  {
    when: '2026',
    title: 'ESSLCE & application to SIT',
    body: 'Sat the Ethiopian Secondary School Leaving Certificate Examination and applied to the B.Sc. in Space Science & Engineering at Shaggar Institute of Technology.',
  },
]

export default function Timeline() {
  return (
    <section id="trajectory" className="py-[5.5rem] border-b border-line">
      <div className="max-w-[1080px] mx-auto px-8">
        <div className="max-w-xl mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-3">Trajectory</div>
          <h2 className="font-display font-semibold text-2xl sm:text-3xl">
            From a Grade 3 curiosity to a university application
          </h2>
          <p className="text-starlight-dim mt-3.5">
            The path so far — academic standing, independent training, and the
            leadership moments in between.
          </p>
        </div>

        <div className="relative pl-9">
          <div className="absolute left-[5px] top-1.5 bottom-1.5 w-px bg-gradient-to-b from-gold to-nebula" />
          {items.map((item, i) => (
            <div key={i} className="relative pb-11 last:pb-0">
              <div className="absolute -left-9 top-1 w-2.5 h-2.5 rounded-full bg-void border-2 border-gold" />
              <div className="font-mono text-xs uppercase tracking-[0.1em] text-nebula">{item.when}</div>
              <h3 className="text-lg font-medium mt-1.5">{item.title}</h3>
              <p className="text-starlight-dim text-[0.95rem] mt-1.5 max-w-xl">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
