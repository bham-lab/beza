import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer id="contact" className="py-20 pb-12 text-center">
      <div className="max-w-[1080px] mx-auto px-8">
        <h2 className="font-display font-semibold text-2xl sm:text-4xl max-w-xl mx-auto mb-5">
          Ready to bring this dedication to Shaggar Institute of Technology.
        </h2>
        <p className="text-starlight-dim">
          Full motivation letter, recommendation letter, ID, and certificates
          are submitted alongside this portfolio in the application portal.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-7 text-sm">
          <a
            href="mailto:bezamelesse756@gmail.com"
            className="flex items-center gap-2 text-starlight-dim border-b border-line hover:text-gold hover:border-gold transition-colors pb-0.5"
          >
            <FiMail /> bezamelesse756@gmail.com
          </a>
          <a
            href="tel:+251981831891"
            className="flex items-center gap-2 text-starlight-dim border-b border-line hover:text-gold hover:border-gold transition-colors pb-0.5"
          >
            <FiPhone /> +251 981 831 891
          </a>
          <span className="flex items-center gap-2 text-starlight-dim">
            <FiMapPin /> Debre Tabor, Ethiopia
          </span>
        </div>

        <div className="mt-14 text-xs text-starlight-dim opacity-60">
          Portfolio prepared for the Shaggar Institute of Technology
          admissions application, July 2026.
        </div>
      </div>
    </footer>
  )
}
