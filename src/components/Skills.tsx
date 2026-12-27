import { motion, useReducedMotion } from 'framer-motion'

const skillCategories = [
  {
    title: 'Software Development',
    skills: [
      'Python',
      'JavaScript',
      'TypeScript',
      'React',
      'Node.js',
      'REST APIs',
      'SQL',
      'Git',
      'Docker',
    ],
  },
  {
    title: 'AI Engineering',
    skills: [
      'LLM Applications',
      'RAG',
      'Prompt Engineering',
      'LangChain',
      'Vector Databases',
      'PyTorch',
      'Model Deployment',
    ],
  },
  {
    title: 'Data Science',
    skills: [
      'Pandas',
      'NumPy',
      'scikit-learn',
      'Statistics',
      'Machine Learning',
      'Data Visualisation',
    ],
  },
]

export function Skills() {
  const isReducedMotion = useReducedMotion()

  const rowReveal = (delay = 0) => ({
    initial: isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-100px' },
    transition: { duration: 0.7, ease: 'easeOut', delay },
  })

  const titleReveal = (delay = 0) => ({
    initial: isReducedMotion ? { opacity: 1 } : { opacity: 0, x: -14 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true },
    transition: { duration: 0.55, ease: 'easeOut', delay },
  })

  const skillReveal = (delay = 0) => ({
    initial: isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.45, ease: 'easeOut', delay },
  })

  const skillHover = isReducedMotion ? {} : { y: -2 }

  return (
    <section id="skills" className="section-padding bg-[#0d0d0d] pt-20 lg:pt-24 pb-20 lg:pb-24 border-b border-white/20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          {...rowReveal()}
          className="flex flex-col gap-2 mb-14 lg:mb-24"
        >
          <span className="text-[11px] font-mono text-[#aaa9a4]/80 uppercase tracking-[0.2em] leading-none block">
            SKILLS / 002
          </span>
          <div className="w-12 h-[4px] bg-[#5f503e]" />
        </motion.div>

        <motion.h2
          {...rowReveal()}
          className="font-display text-[10vw] lg:text-section leading-none tracking-tight mb-16 lg:mb-24"
        >
          SKILLS
        </motion.h2>

        <div className="space-y-16 lg:space-y-24 pb-10">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              {...rowReveal(index * 0.14)}
              className="relative group"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-12 gap-y-4 lg:gap-y-6 items-baseline pb-10">
                <motion.h3
                  {...titleReveal(index * 0.14 + 0.06)}
                  className="text-white font-semibold text-lg lg:text-xl tracking-tight leading-none group-hover:text-[#EC7441] transition-colors duration-300"
                >
                  {category.title}
                </motion.h3>

                <div className="flex flex-wrap gap-x-3 gap-y-4 lg:gap-x-7 lg:gap-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      {...skillReveal(skillIndex * 0.025)}
                      whileHover={skillHover}
                      className="inline-block text-[#c4b7a7] hover:text-[#EC7441] transition-colors duration-200 font-light text-base lg:text-lg tracking-tight"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>

              {index < skillCategories.length - 1 && (
                <motion.div
                  initial={isReducedMotion ? { width: '100%' } : { width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.14 + 0.3,
                    ease: 'easeOut',
                  }}
                  className="absolute left-0 bottom-0 h-[1px] bg-[rgba(196,183,167,0.16)] group-hover:bg-[#EC7441]/50 transition-colors duration-300"
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
