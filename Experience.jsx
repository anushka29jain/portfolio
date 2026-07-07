import { motion } from 'framer-motion'
import { HiBriefcase } from 'react-icons/hi2'
import { experience } from '../data/portfolioData'

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow"
        >
          Experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-heading mt-3"
        >
          Where I&apos;ve <span className="gradient-text">contributed</span>
        </motion.h2>

        <div className="mt-14 relative pl-8 sm:pl-10">
          <div className="absolute left-[9px] sm:left-[13px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-primary-light to-primary/20" />

          {experience.map((job, i) => (
            <motion.div
              key={job.role + job.org}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative mb-12 last:mb-0"
            >
              <span className="absolute -left-8 sm:-left-10 top-1 w-5 h-5 rounded-full bg-bg border-2 border-accent grid place-items-center">
                <span className="w-2 h-2 rounded-full bg-accent" />
              </span>

              <div className="glass rounded-2xl p-6 hover:shadow-glow transition-shadow duration-300">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="eyebrow !text-[10px]">{job.period}</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-white flex items-center gap-2">
                  <HiBriefcase className="text-accent shrink-0" />
                  {job.role}
                </h3>
                <p className="text-sm text-primary-light font-medium mt-1">{job.org}</p>
                <ul className="mt-3 space-y-1.5">
                  {job.points.map((point) => (
                    <li key={point} className="text-sm text-slate-400 flex gap-2">
                      <span className="text-primary-light mt-1.5 w-1 h-1 rounded-full bg-primary-light shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
