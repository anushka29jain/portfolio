import { motion } from 'framer-motion'
import { aboutStats } from '../data/portfolioData'
import useCounter from '../hooks/useCounter'

function StatCard({ label, value, suffix, index }) {
  const [ref, count] = useCounter(value)
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -6 }}
      className="glass rounded-2xl p-6 text-center hover:shadow-glow transition-shadow duration-300"
    >
      <p className="font-display font-extrabold text-3xl sm:text-4xl gradient-text">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-xs sm:text-sm text-slate-400 font-medium">{label}</p>
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow"
        >
          About Me
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-heading mt-3 max-w-2xl"
        >
          Turning ideas into <span className="gradient-text">real, working software</span>
        </motion.h2>

        <div className="mt-12 grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-5 text-slate-400 leading-relaxed text-base sm:text-lg"
          >
            <p>
              I am a Full Stack Developer and AI &amp; Machine Learning undergraduate passionate
              about building scalable web applications, intuitive user experiences, and impactful
              software solutions.
            </p>
            <p>
              I enjoy working across the MERN stack while continuously learning new technologies
              and solving real-world problems — one clean commit at a time.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {aboutStats.map((stat, i) => (
              <StatCard key={stat.label} index={i} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
