import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { HiArrowDown, HiOutlineDocumentArrowDown } from 'react-icons/hi2'
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi'
import { personal } from '../data/portfolioData'
import ParticleBackground from './ParticleBackground'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: 'easeOut' },
  }),
}

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20"
    >
      {/* Ambient blobs */}
      <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] bg-primary/30 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-32 w-[26rem] h-[26rem] bg-accent/25 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }} />
      <div className="absolute bottom-0 left-1/3 w-[22rem] h-[22rem] bg-cyan/10 rounded-full blur-3xl animate-blob" style={{ animationDelay: '8s' }} />

      <ParticleBackground count={50} />

      <div className="relative z-10 w-full section-padding !py-0 grid lg:grid-cols-[1.15fr_0.85fr] gap-16 items-center">
        {/* Text column */}
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="eyebrow mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-primary-light animate-pulse" />
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-white"
          >
            {personal.name}
          </motion.h1>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-5 font-heading text-xl sm:text-2xl text-slate-300 h-10"
          >
            <TypeAnimation
              sequence={personal.roles.flatMap((r) => [r, 1800])}
              wrapper="span"
              speed={45}
              className="gradient-text-animated font-semibold"
              repeat={Infinity}
            />
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-6 max-w-xl text-slate-400 leading-relaxed"
          >
            {personal.tagline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button onClick={() => scrollTo('projects')} className="btn-primary group">
              View Projects
              <HiArrowDown className="group-hover:translate-y-0.5 transition-transform" />
            </button>
            <a href={personal.resumeUrl} download className="btn-outline group">
              Download Resume
              <HiOutlineDocumentArrowDown className="group-hover:translate-y-0.5 transition-transform" />
            </a>
            <button onClick={() => scrollTo('contact')} className="btn-outline">
              Contact Me
            </button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="mt-10 flex items-center gap-4"
          >
            {[
              { icon: FiGithub, href: personal.socials.github },
              { icon: FiLinkedin, href: personal.socials.linkedin },
              { icon: FiTwitter, href: personal.socials.twitter },
              { icon: FiMail, href: `mailto:${personal.email}` },
            ].map(({ icon: Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4, scale: 1.1 }}
                className="w-10 h-10 grid place-items-center rounded-full glass text-slate-300 hover:text-white hover:shadow-glow transition-shadow"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Avatar / illustration column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.3 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-primary via-primary-light to-accent opacity-40 blur-2xl animate-spin-slow" />
            <div className="relative w-full h-full rounded-[2.5rem] glass shadow-glow-lg flex items-center justify-center overflow-hidden">
              <span className="font-display font-extrabold text-7xl sm:text-8xl gradient-text">AJ</span>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="absolute -top-6 -left-8 glass rounded-2xl px-4 py-2.5 shadow-card text-xs font-heading"
            >
              <span className="gradient-text font-semibold">React</span> Developer
            </motion.div>
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ repeat: Infinity, duration: 6, delay: 0.5 }}
              className="absolute -bottom-4 -right-6 glass rounded-2xl px-4 py-2.5 shadow-card text-xs font-heading"
            >
              200+ <span className="gradient-text font-semibold">Problems Solved</span>
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, delay: 1 }}
              className="absolute top-1/2 -right-10 glass rounded-full w-14 h-14 grid place-items-center shadow-card"
            >
              <span className="text-2xl">🤖</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo('about')}
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-white transition-colors"
        aria-label="Scroll down"
      >
        <HiArrowDown size={22} />
      </motion.button>
    </section>
  )
}
