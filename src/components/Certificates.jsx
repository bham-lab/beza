const certs = [
  {
    img: '/assets/cert-webdev.jpg',
    alt: 'Certificate: Basic Computer Skill, HTML and CSS Training',
    when: 'APR–MAY 2023',
    title: 'Basic Computer Skills, HTML & CSS Training',
    org: 'STEM Synergy × Debre Tabor University',
  },
  {
    img: '/assets/cert-hydraulics.jpg',
    alt: 'Certificate: Web Programming, Hydraulics, Pneumatics and Electronics Training',
    when: 'DEC 2024 – MAR 2025',
    title: 'Web Programming, Hydraulics, Pneumatics & Electronics',
    org: "Girl's Big Camp Program — Open Heart Dreams Organization",
  },
  {
    img: '/assets/cert-robotics.jpg',
    alt: 'Certificate of Appreciation: 2nd Rank, STEM Robotics Training Program',
    when: 'DEC 2024 – MAR 2025',
    title: 'STEM Robotics Training — 2nd Rank',
    org: 'STEM Power × Debre Tabor University',
  },
]

export default function Certificates() {
  return (
    <section id="certificates" className="py-[5.5rem] border-b border-line">
      <div className="max-w-[1080px] mx-auto px-8">
        <div className="max-w-xl mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-3">
            Certificates &amp; Training
          </div>
          <h2 className="font-display font-semibold text-2xl sm:text-3xl">
            Hands-on training beyond the classroom
          </h2>
          <p className="text-starlight-dim mt-3.5">
            All completed at the Debre Tabor University STEM Center, in
            partnership with STEM Synergy, STEM Power, and Open Heart Dreams
            Organization.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {certs.map((c) => (
            <div
              key={c.title}
              className="bg-void-card border border-line rounded-xl overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:border-gold"
            >
              <img
                src={c.img}
                alt={c.alt}
                className="w-full h-[180px] object-cover grayscale-[15%] contrast-[1.05]"
              />
              <div className="p-5">
                <div className="font-mono text-[0.68rem] text-nebula">{c.when}</div>
                <h4 className="text-sm font-medium mt-1.5 leading-snug">{c.title}</h4>
                <p className="text-xs text-starlight-dim mt-1.5">{c.org}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
