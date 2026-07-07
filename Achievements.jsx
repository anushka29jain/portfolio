import { motion } from 'framer-motion'
import { HiTrophy } from 'react-icons/hi2'
import { achievements } from '../data/portfolioData'

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow"
        >
          Achievements
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-heading mt-3"
        >
          Milestones along the <span className="gradient-text">way</span>
        </motion.h2>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 hover:shadow-glow transition-shadow duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-accent grid place-items-center mb-4 shadow-glow">
                <HiTrophy className="text-white" size={20} />
              </div>
              <h3 className="font-heading font-semibold text-white leading-snug">{a.title}</h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">{a.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
