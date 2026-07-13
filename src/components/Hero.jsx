import { FaGraduationCap, FaMedal, FaRobot } from 'react-icons/fa'
import { HiOutlineArrowRight } from 'react-icons/hi'

export default function Hero() {
  return (
    <header className="relative pt-28 pb-24 overflow-hidden border-b border-line">
      <div className="max-w-[1080px] mx-auto px-8 relative z-10">
        <div className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-5">
          Debre Tabor, Amhara, Ethiopia
        </div>

        <h1 className="font-display font-semibold text-[2.2rem] sm:text-[3.4rem] leading-[1.12] max-w-3xl">
          Reading the universe in the language of{' '}
          <em className="italic text-gold not-italic sm:italic">mathematics.</em>
        </h1>

        <p className="mt-6 max-w-xl text-starlight-dim text-base sm:text-lg">
          Bezakulu Melesse Birru — final-year student at Tewodros II Secondary
          School, applying to the B.Sc. in Space Science &amp; Engineering.
          Building toward a PhD in quantum mechanics and a research life in
          cosmology.
        </p>

        <div className="mt-9 flex flex-wrap gap-3.5">
          <Pill icon={<FaGraduationCap />}>
            <b className="text-starlight font-medium">Top 5%</b> of 50 students
          </Pill>
          <Pill icon={<FaMedal />}>
            <b className="text-starlight font-medium">2nd Place</b> — Web Dev &amp; Design competition
          </Pill>
          <Pill icon={<FaRobot />}>
            <b className="text-starlight font-medium">2nd Rank</b> — STEM Robotics training
          </Pill>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#project"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md text-sm font-medium bg-gold text-void hover:-translate-y-0.5 transition-transform"
          >
            See the featured project <HiOutlineArrowRight />
          </a>
          <a
            href="#contact"
            className="inline-block px-6 py-3.5 rounded-md text-sm font-medium border border-line hover:border-gold hover:text-gold transition-colors"
          >
            Get in touch
          </a>
        </div>

        <Trajectory />
      </div>
    </header>
  )
}

function Pill({ icon, children }) {
  return (
    <div className="flex items-center gap-2 border border-line rounded-full px-4 py-2 text-xs sm:text-sm text-starlight-dim">
      <span className="text-gold">{icon}</span>
      {children}
    </div>
  )
}

function Trajectory() {
  return (
    <div className="mt-16">
      <svg viewBox="0 0 1000 140" preserveAspectRatio="none" className="w-full h-auto overflow-visible">
        <path
          d="M20,110 C150,120 220,60 340,70 C440,78 480,30 600,35 C720,40 760,90 860,60 C910,45 940,50 980,20"
          stroke="#8a6fd1"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="4 5"
        />
        <circle cx="20" cy="110" r="4" fill="#b9c0d4" />
        <circle cx="340" cy="70" r="4" fill="#b9c0d4" />
        <circle cx="600" cy="35" r="4" fill="#b9c0d4" />
        <circle cx="860" cy="60" r="4" fill="#b9c0d4" />
        <circle cx="980" cy="20" r="6" fill="#e8b84b" />
        <text x="10" y="128" className="fill-starlight-dim font-mono" fontSize="10">GR.3 — GALILEO</text>
        <text x="290" y="58" className="fill-starlight-dim font-mono" fontSize="10">STEM · DTU</text>
        <text x="555" y="23" className="fill-starlight-dim font-mono" fontSize="10">TEAM LEAD</text>
        <text x="815" y="48" className="fill-starlight-dim font-mono" fontSize="10">GR.11–12 TOP 3</text>
        <text x="905" y="14" className="fill-starlight-dim font-mono" fontSize="10">SIT · 2026</text>
      </svg>
    </div>
  )
}
