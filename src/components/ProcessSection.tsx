import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/portfolioData';
import {
  cardItemVariant,
  expressiveSpring,
  fadeUpVariant,
  staggerContainerVariant,
} from '../utils/motionPresets';

export function ProcessSection() {
  return (
    <motion.section
      id="process"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={staggerContainerVariant}
      className="max-w-7xl mx-auto px-6 py-16 border-t border-[var(--border)]"
    >
      <motion.div variants={fadeUpVariant} className="space-y-4 mb-10">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#DFE5EC] dark:bg-[#1B222C] text-xs font-semibold text-[#3C5F8D] dark:text-[#8EB2DF] uppercase tracking-wider">
          Process
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text)] text-balance">
          How we can work together
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROCESS_STEPS.map((step) => (
          <motion.div
            key={step.num}
            variants={cardItemVariant}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={expressiveSpring}
            className="p-6 rounded-[28px] bg-[var(--surface)] border border-[var(--border)] hover:border-[#5980B1]/70 transition-colors duration-200 space-y-3"
          >
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#DFE5EC] dark:bg-[#1E2530] text-xs font-semibold text-[#3C5F8D] dark:text-[#8EB2DF] tabular-nums">
              {step.num}
            </span>
            <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text)]">
              {step.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--muted-text)]">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
