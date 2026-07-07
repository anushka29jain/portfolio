import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi'
import { personal } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 px-6 sm:px-10 lg:px-24 py-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        <p className="text-sm text-slate-500 text-center sm:text-left">
          © 2026 {personal.name}. Made with React <span className="text-primary-light">❤</span>
        </p>

        <div className="flex items-center gap-4">
          {[
            { icon: FiGithub, href: personal.socials.github },
            { icon: FiLinkedin, href: personal.socials.linkedin },
            { icon: FiTwitter, href: personal.socials.twitter },
            { icon: FiMail, href: `mailto:${personal.email}` },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 grid place-items-center rounded-full glass text-slate-400 hover:text-white hover:shadow-glow transition-shadow"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
