import { FaUsers, FaBullhorn, FaCode, FaMedal } from 'react-icons/fa'

export default function Project() {
  return (
    <section id="project" className="py-[5.5rem] border-b border-line">
      <div className="max-w-[1080px] mx-auto px-8">
        <div className="max-w-xl mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-3">Featured Project</div>
          <h2 className="font-display font-semibold text-2xl sm:text-3xl">
            School Web Development &amp; Design Project
          </h2>
          <p className="text-starlight-dim mt-3.5">
            A representative mockup of the site's structure below — the
            certificate in the next section documents the underlying
            training.
          </p>
        </div>

        <div className="bg-void-card border border-line rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-[1.1fr_1fr]">
          <div className="bg-void-soft">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-line">
              <span className="w-2.5 h-2.5 rounded-full bg-line" />
              <span className="w-2.5 h-2.5 rounded-full bg-line" />
              <span className="w-2.5 h-2.5 rounded-full bg-line" />
              <span className="ml-2.5 bg-void rounded-md px-3.5 py-1 text-xs text-starlight-dim font-mono">
                tewodrosII-schoolsite.et
              </span>
            </div>
            <div className="p-8 min-h-[220px] flex flex-col gap-3.5">
              <div className="flex gap-4">
                <span className="h-2 w-12 bg-line rounded" />
                <span className="h-2 w-12 bg-line rounded" />
                <span className="h-2 w-12 bg-line rounded" />
                <span className="h-2 w-12 bg-line rounded" />
              </div>
              <div className="flex gap-6 mt-3.5">
                <div className="flex-1">
                  <div className="h-4 w-[70%] bg-gold/50 rounded mb-3" />
                  <div className="h-2 bg-line rounded mb-2" />
                  <div className="h-2 w-[60%] bg-line rounded mb-2" />
                </div>
                <div className="flex-shrink-0 w-[120px] h-20 rounded-lg bg-gradient-to-br from-nebula to-gold opacity-40" />
              </div>
              <div className="mt-auto text-xs text-starlight-dim italic flex items-center gap-2">
                <FaCode className="text-nebula" />
                Illustrative recreation of the project's layout — not a live screenshot.
              </div>
            </div>
          </div>

          <div className="p-8">
            <h3 className="font-display text-xl font-semibold">
              Team Lead — Web Development &amp; Design
            </h3>
            <div className="font-mono text-gold text-sm mt-1.5">
              Grade 11–12 · Tewodros II Secondary School
            </div>
            <p className="text-starlight-dim mt-3.5">
              Led a small team through the full build: collecting information
              from the school administration, contributing to development,
              and preparing the final presentation. Presented the finished
              project to Ministry of Education and zonal education officials
              at the graduation event, competing against five other teams for
              2nd place overall.
            </p>
            <div className="flex flex-wrap gap-2.5 mt-4">
              <Tag icon={<FaCode />}>HTML &amp; CSS</Tag>
              <Tag icon={<FaUsers />}>Team Leadership</Tag>
              <Tag icon={<FaBullhorn />}>Public Presentation</Tag>
              <Tag icon={<FaMedal />}>2nd Place</Tag>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Tag({ icon, children }) {
  return (
    <span className="flex items-center gap-1.5 text-xs border border-line px-3 py-1.5 rounded-full text-starlight-dim">
      <span className="text-gold">{icon}</span>
      {children}
    </span>
  )
}
