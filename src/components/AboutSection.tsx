import { motion } from 'motion/react';
import { fadeUpVariant } from '../utils/motionPresets';

export function AboutSection() {
  return (
    <motion.section
      id="about"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={fadeUpVariant}
      className="max-w-7xl mx-auto px-6 py-16 border-t border-[var(--border)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#DFE5EC] dark:bg-[#1B222C] text-xs font-semibold text-[#3C5F8D] dark:text-[#8EB2DF] uppercase tracking-wider">
            About
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text)] text-balance">
            Practical tech support meets modern AI web building.
          </h2>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <p className="text-lg leading-relaxed text-[var(--muted-text)]">
            Stephen is a Virtual Assistant, Vibe Coder, and AI Web Developer focused on helping
            small businesses and solo providers keep their digital presence and daily operations
            running smoothly.
          </p>
          <p className="text-base leading-relaxed text-[var(--muted-text)]">
            With a hands-on background in managing networks and systems, repairing computers,
            troubleshooting technical issues, and handling day-to-day IT operations, AssistifySteve
            bridges the gap between reliable infrastructure and clean, modern web experiences.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
