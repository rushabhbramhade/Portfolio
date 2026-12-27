import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Lanyard from '@/components/Lanyard'
import ScrollReveal from '@/components/ScrollReveal'
import '@/components/Lanyard.css'

export function About() {
  const [reducedMotion, setReducedMotion] = useState(false)

  // Reduced motion media query
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = () => setReducedMotion(mq.matches)
    setReducedMotion(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const serifFont = 'Georgia, "Times New Roman", Times, serif'

  return (
    <section id="about" className="section-padding relative pb-32 lg:pb-40 border-b border-white/20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 items-start">
          {/* Left Column */}
          <div className="flex flex-col gap-8">
            <motion.div
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="flex flex-col gap-2"
            >
              <span className="text-[11px] font-mono text-[#aaa9a4]/80 uppercase tracking-[0.2em] leading-none block">
                ABOUT / 001
              </span>
              <div className="w-12 h-[4px] bg-[#5f503e]" />
            </motion.div>

            <motion.div
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="hidden lg:block"
            >
              <div className="text-xs font-mono text-[#aaa9a4]/60 leading-relaxed tracking-wider uppercase">
                Software Developer · AI Engineer · Data Science
              </div>
            </motion.div>

            <div className="w-full flex justify-center">
              <motion.div
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                className="relative aspect-[4/5] rounded-lg"
              >
                <Lanyard
                  frontImage="/Gemini_Generated_Image%20(1).png"
                  backImage="/Clawd_%20Coffee.jpeg"
                  cardColor="#120f17"
                  orientation="portrait"
                  finish="metallic"
                  metal="graphite"
                  size={0.55}
                  anchor="center"
                  strapLength={0.55}
                  strapWidth={0.7}
                  gravity={1.2}
                  damping={0.5}
                  elasticity={0.5}
                  breeze={0.3}
                  interactive={true}
                  intro={true}
                />
                <a
                  href="/about"
                  className="text-link absolute left-0 top-[100%] z-10"
                >
                  Explore the journey ↗
                </a>
              </motion.div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-8">
            {/* Main Heading */}
            <div style={{ fontFamily: serifFont }}>
              <ScrollReveal
                highlightColor="#EC7441"
                mode="scrub"
                splitBy="words"
                effect="fade"
                stagger={0.05}
                duration={0.8}
                smoothing={0}
                baseOpacity={0.1}
                baseRotation={0}
                baseOffset={0}
                enableBlur={true}
                blurStrength={4}
                containerClassName="!mt-0 !mb-8"
                textClassName="!text-[52px] lg:!text-[64px] !leading-[1.08] !tracking-tight !text-white !font-normal"
              >
                I build thoughtful software for complex problems.
              </ScrollReveal>
            </div>

            {/* Introduction */}
            <motion.p
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-base lg:text-lg text-[#aaa9a4]/90 leading-[1.7] max-w-[700px] mb-8"
            >
              I'm Rushabh Bramhade, a software developer interested in the intersection of Artificial Intelligence, software engineering, and data science.
            </motion.p>

            {/* Description */}
            <motion.p
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-base lg:text-lg text-[#aaa9a4]/90 leading-[1.7] max-w-[700px] mb-12"
            >
              I enjoy transforming complex ideas into practical applications, combining thoughtful engineering, modern technologies, and intelligent systems to create useful digital experiences.
            </motion.p>

            {/* Areas of Focus */}
            <div className="mb-12">
              <motion.div
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                className="text-[11px] font-mono text-[#aaa9a4]/80 uppercase tracking-[0.2em] mb-8 leading-none block"
              >
                WHAT I EXPLORE
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <motion.div
                  initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                >
                  <div className="text-[3rem] font-serif text-white leading-none mb-3" style={{ fontFamily: serifFont }}>
                    01
                  </div>
                  <div className="text-sm font-medium text-white mb-2 tracking-tight uppercase">
                    AI
                  </div>
                  <div className="text-xs text-[#aaa9a4]/70 leading-relaxed max-w-[200px]">
                    LLM applications, Retrieval-Augmented Generation (RAG), and intelligent workflows.
                  </div>
                </motion.div>

                <motion.div
                  initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                >
                  <div className="text-[3rem] font-serif text-white leading-none mb-3" style={{ fontFamily: serifFont }}>
                    02
                  </div>
                  <div className="text-sm font-medium text-white mb-2 tracking-tight uppercase">
                    SOFTWARE
                  </div>
                  <div className="text-xs text-[#aaa9a4]/70 leading-relaxed max-w-[200px]">
                    Full-stack development, APIs, and system design.
                  </div>
                </motion.div>

                <motion.div
                  initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                >
                  <div className="text-[3rem] font-serif text-white leading-none mb-3" style={{ fontFamily: serifFont }}>
                    03
                  </div>
                  <div className="text-sm font-medium text-white mb-2 tracking-tight uppercase">
                    DATA
                  </div>
                  <div className="text-xs text-[#aaa9a4]/70 leading-relaxed max-w-[200px]">
                    Database engineering, SQL, and machine learning.
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Closing Statement */}
            <motion.div
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="pt-8 border-t border-[#5f503e]/40"
            >
              <div style={{ fontFamily: serifFont }}>
                <ScrollReveal
                  highlightColor="#EC7441"
                  mode="scrub"
                  splitBy="words"
                  effect="rise"
                  stagger={0.05}
                  duration={0.8}
                  smoothing={0}
                  baseOpacity={0.1}
                  baseRotation={0}
                  baseOffset={0}
                  enableBlur={true}
                  blurStrength={4}
                  containerClassName="!mt-0 !mb-4 max-w-[700px]"
                  textClassName="!text-[30px] lg:!text-[38px] !leading-relaxed !text-[#E8DDC9] !italic !font-normal"
                >
                  "Beyond writing code, I care about building things that are useful, reliable, and meaningful."
                </ScrollReveal>
              </div>
              <span className="text-[11px] font-mono text-[#aaa9a4]/60 uppercase tracking-[0.2em] leading-none block">
                CURIOUS BY NATURE. BUILT TO CREATE.
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
