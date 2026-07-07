import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { HiOutlineEnvelope, HiOutlinePhone, HiCheckCircle } from 'react-icons/hi2'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { personal } from '../data/portfolioData'

// NOTE: Replace these with your own EmailJS service ID, template ID, and public key.
// Sign up free at https://www.emailjs.com/
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
      setStatus('sent')
      formRef.current.reset()
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  const inputClass =
    'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-300 focus:border-primary-light focus:shadow-glow'

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow"
        >
          Contact
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-heading mt-3"
        >
          Let&apos;s build something <span className="gradient-text">great together</span>
        </motion.h2>

        <div className="mt-14 grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <p className="text-slate-400 leading-relaxed">
              Have an idea, a role, or just want to say hi? My inbox is always open.
            </p>

            <a href={`mailto:${personal.email}`} className="flex items-center gap-4 glass rounded-2xl p-4 hover:shadow-glow transition-shadow">
              <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-accent grid place-items-center shrink-0">
                <HiOutlineEnvelope className="text-white" size={18} />
              </span>
              <div>
                <p className="text-xs text-slate-500">Email</p>
                <p className="text-sm text-white font-medium">{personal.email}</p>
              </div>
            </a>

            <a href={`tel:${personal.phone}`} className="flex items-center gap-4 glass rounded-2xl p-4 hover:shadow-glow transition-shadow">
              <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent to-cyan grid place-items-center shrink-0">
                <HiOutlinePhone className="text-white" size={18} />
              </span>
              <div>
                <p className="text-xs text-slate-500">Phone</p>
                <p className="text-sm text-white font-medium">{personal.phone}</p>
              </div>
            </a>

            <div className="flex gap-3 pt-2">
              <a href={personal.socials.github} target="_blank" rel="noreferrer" className="w-11 h-11 grid place-items-center rounded-xl glass text-slate-300 hover:text-white hover:shadow-glow transition-shadow">
                <FiGithub size={18} />
              </a>
              <a href={personal.socials.linkedin} target="_blank" rel="noreferrer" className="w-11 h-11 grid place-items-center rounded-xl glass text-slate-300 hover:text-white hover:shadow-glow transition-shadow">
                <FiLinkedin size={18} />
              </a>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative glass rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Name</label>
                <input name="user_name" required placeholder="Your name" className={inputClass} />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Email</label>
                <input type="email" name="user_email" required placeholder="you@example.com" className={inputClass} />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">Subject</label>
              <input name="subject" required placeholder="What's this about?" className={inputClass} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">Message</label>
              <textarea name="message" required rows={5} placeholder="Tell me a bit more..." className={`${inputClass} resize-none`} />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary w-full justify-center disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            <AnimatePresence>
              {status === 'sent' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex items-center gap-2 text-emerald-400 text-sm justify-center"
                >
                  <HiCheckCircle size={18} /> Message sent — I&apos;ll get back to you soon!
                </motion.div>
              )}
              {status === 'error' && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-red-400 text-sm text-center"
                >
                  Something went wrong. Please try again or email me directly.
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
