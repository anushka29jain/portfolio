import { motion, AnimatePresence } from 'framer-motion'
import { HiXMark } from 'react-icons/hi2'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm grid place-items-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg glass rounded-3xl p-7 sm:p-9 shadow-glow-lg max-h-[85vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-9 h-9 grid place-items-center rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
              aria-label="Close"
            >
              <HiXMark size={18} />
            </button>

            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.color} mb-5`} />

            <h3 className="font-display font-bold text-2xl text-white">{project.title}</h3>
            <p className="text-primary-light text-sm font-medium mt-1">{project.tagline}</p>
            <p className="text-slate-400 text-sm leading-relaxed mt-4">{project.description}</p>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-wider text-slate-500 font-heading mb-2">Highlights</p>
              <ul className="space-y-1.5">
                {project.features.map((f) => (
                  <li key={f} className="text-sm text-slate-300 flex gap-2">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-primary-light shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-7 flex gap-3">
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary !py-2.5 !px-5 text-xs flex-1 justify-center">
                Live Demo <FiExternalLink />
              </a>
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-outline !py-2.5 !px-5 text-xs flex-1 justify-center">
                GitHub <FiGithub />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
