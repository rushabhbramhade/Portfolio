import { motion } from 'framer-motion'
import Dither from '@/components/Dither'
import { RoleTyper } from '@/components/RoleTyper'
import CountUp from '@/components/CountUp'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section className="relative h-screen w-full">
      {/* Background Dither effect (preserved exactly) */}
      <div className="absolute inset-0 w-full h-full">
        <Dither
          waveColor="#bcbcbc"
          backgroundColor="#120f17"
          ditherMode="bayer"
          colorNum={16}
          pixelSize={2}
          waveSpeed={0.05}
          waveFrequency={2}
          waveAmplitude={0.3}
          mouseEffect="erase"
          mouseRadius={0.3}
          brightness={0.01}
          mouseStrength={0.75}
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40 md:bg-black/30" />
      </div>

      {/* Resume button - editorial style, top-right (position preserved) */}
      <div className="absolute top-0 right-0 z-20 p-6">
        <button
          type="button"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          className={cn(
            "relative group flex items-center justify-between w-[228px] min-h-[48px] rounded-sm border border-[#5f503e] bg-[#EC7441] text-[#17120D] text-[15px] font-bold tracking-[0.08em] uppercase px-[15px] py-[12px] gap-[10px] transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black hover:bg-[#EC7441] hover:border-[#EC7441] active:bg-[#EC7441] active:border-[#e4d8c6] after:content-[''] after:absolute after:pointer-events-none after:-top-[60%] after:-right-[50%] after:-bottom-[60%] after:-left-[50%] after:bg-[linear-gradient(110deg,#0000_42%,#d6bb8d24_50%,#0000_58%)] after:transition-transform after:duration-[600ms] after:translate-x-[-75%] group-hover:after:translate-x-[175%]"
          )}
          aria-label="Download resume"
        >
          <span className="text-left leading-none">Resume</span>
          <span
            className={cn(
              "transition-transform duration-300 inline-block",
              "group-hover:translate-x-1 group-hover:-translate-y-1"
            )}
          >
            ↗
          </span>
        </button>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-end md:items-center pb-32 md:pb-0 px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="w-full max-w-5xl">
          {/* Typography */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1
              className="font-display leading-none tracking-tighter text-[15vw] sm:text-[12vw] md:text-hero normal-case text-white"
              aria-label="I'm Rushabh Bramhade"
            >
              <span className="block">I'm</span>
              <span className="block">Rushabh Bramhade</span>
            </h1>

            <RoleTyper />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="pl-2 mt-6 md:mt-8 text-sm sm:text-base text-white/80 max-w-sm md:max-w-md leading-relaxed"
            >
              I design and engineer intelligent, data-driven software, transforming complex ideas into scalable, reliable products that create real-world impact.
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Statistics / Proof Strip - bottom of hero, normal document flow */}
      <div className="pt-0 pb-12 px-0 overflow-hidden">
        <div
          className="border-t border-b border-[#ccdcf524]/60 bg-[#101010e8]/80 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 lg:gap-x-[36px] gap-y-6 lg:gap-y-0 px-4 md:px-0 py-6 lg:py-[37px]"
        >
          {/* Column 1 */}
          <div className="pl-8 lg:border-r lg:border-[#ccdcf524]/40 lg:pr-8">
            <CountUp
              from={0}
              to={3}
              duration={1}
              trigger="view"
              prefix="0"
              className="text-[3rem] lg:text-[4rem] font-serif text-white leading-none mb-2 lg:mb-3 block"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            />
            <div className="text-sm lg:text-base text-white/90 font-medium mb-1">
              Core areas of focus
            </div>
            <div className="text-xs lg:text-sm text-[#aaa9a4]/70 leading-relaxed">
              AI · Software · Data
            </div>
          </div>

          {/* Column 2 */}
          <div className="lg:border-r lg:border-[#ccdcf524]/40 lg:pr-8">
            <CountUp
              from={0}
              to={1}
              duration={1}
              trigger="view"
              prefix="0"
              className="text-[3rem] lg:text-[4rem] font-serif text-white leading-none mb-2 lg:mb-3 block"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            />
            <div className="text-sm lg:text-base text-white/90 font-medium mb-1">
              AI product in development
            </div>
            <div className="text-xs lg:text-sm text-[#aaa9a4]/70 leading-relaxed">
              Intelligent data platform
            </div>
          </div>

          {/* Column 3 */}
          <div className="lg:border-r lg:border-[#ccdcf524]/40 lg:pr-8">
            <CountUp
              from={0}
              to={30}
              duration={1}
              trigger="view"
              suffix="+"
              className="text-[3rem] lg:text-[4rem] font-serif text-white leading-none mb-2 lg:mb-3 block"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            />
            <div className="text-sm lg:text-base text-white/90 font-medium mb-1">
              Technologies explored
            </div>
            <div className="text-xs lg:text-sm text-[#aaa9a4]/70 leading-relaxed">
              Tools & technologies
            </div>
          </div>

          {/* Column 4 — Right-side Statement */}
          <div className="flex flex-col lg:h-auto mt-4">
            <div className="text-xs lg:text-sm font-mono text-[#aaa9a4]/80 uppercase tracking-widest">
              THE WORK.
            </div>
            <div className="mt-2 text-xs lg:text-sm font-mono text-[#aaa9a4]/80 uppercase tracking-widest">
              THE IDEAS.
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <div className="text-xs lg:text-sm font-mono text-[#EC7441] uppercase tracking-widest">
                THE IMPACT.
              </div>
              <span className="text-[#EC7441]">↗</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
