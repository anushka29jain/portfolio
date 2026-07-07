import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { projects } from '../data/portfolioData'
import ProjectModal from './ProjectModal'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)

  const allTech = useMemo(() => {
    const set = new Set(['All'])
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)))
    return Array.from(set)
  }, [])

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.tech.includes(filter))),
    [filter]
  )

  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow"
        >
          Featured Work
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-heading mt-3"
        >
          Projects I&apos;m <span className="gradient-text">proud of</span>
        </motion.h2>

        {/* Filter pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {allTech.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`text-xs font-heading font-medium px-4 py-2 rounded-full border transition-all duration-300 ${
                filter === t
                  ? 'bg-gradient-to-r from-primary to-accent text-white border-transparent shadow-glow'
                  : 'border-white/10 text-slate-400 hover:text-white hover:border-primary-light/50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-8">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              onClick={() => setActive(project)}
              className="group cursor-pointer glass rounded-3xl p-1 hover:shadow-glow-lg transition-shadow duration-500"
            >
              <div className="relative rounded-[1.35rem] overflow-hidden aspect-[16/10] bg-gradient-to-br from-white/5 to-transparent">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-35 transition-opacity duration-500`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display font-extrabold text-4xl sm:text-5xl text-white/10 group-hover:text-white/20 group-hover:scale-110 transition-all duration-500">
                    {project.title}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <span className="text-xs font-heading text-white/90">Click for details →</span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-heading font-semibold text-xl text-white">{project.title}</h3>
                <p className="text-sm text-slate-400 mt-1.5">{project.tagline}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/5 text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex gap-4">
                  <a
                    href={project.liveUrl}
                    onClick={(e) => e.stopPropagation()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-medium text-primary-light hover:text-white transition-colors"
                  >
                    Live Demo <FiExternalLink size={12} />
                  </a>
                  <a
                    href={project.githubUrl}
                    onClick={(e) => e.stopPropagation()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-medium text-slate-400 hover:text-white transition-colors"
                  >
                    GitHub <FiGithub size={12} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  )
}
