import { motion } from 'framer-motion'
import { HiAcademicCap } from 'react-icons/hi2'
import { education } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow"
        >
          Education
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-heading mt-3"
        >
          Academic <span className="gradient-text">Journey</span>
        </motion.h2>

        <div className="mt-14 relative pl-8 sm:pl-10">
          <div className="absolute left-[9px] sm:left-[13px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-primary-light to-accent/30" />

          {education.map((item, i) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative mb-12 last:mb-0"
            >
              <span className="absolute -left-8 sm:-left-10 top-1 w-5 h-5 rounded-full bg-bg border-2 border-primary-light grid place-items-center">
                <span className="w-2 h-2 rounded-full bg-primary-light" />
              </span>

              <div className="glass rounded-2xl p-6 hover:shadow-glow transition-shadow duration-300">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="eyebrow !text-[10px]">{item.period}</span>
                  {item.detail && (
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/20 text-primary-light">
                      {item.detail}
                    </span>
                  )}
                </div>
                <h3 className="font-heading font-semibold text-lg text-white flex items-center gap-2">
                  <HiAcademicCap className="text-primary-light shrink-0" />
                  {item.degree}
                </h3>
                <p className="text-sm text-slate-400 mt-1">{item.field}</p>
                <p className="text-sm text-slate-500 mt-1">{item.school}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
