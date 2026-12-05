import { useState } from 'react';
import { motion } from 'motion/react';
import { Globe, Settings, Sparkles } from 'lucide-react';
import {
  CAPABILITY_AREAS,
  TOOLS,
  type CapabilityArea,
  type ToolItem,
} from '../data/portfolioData';
import {
  cardItemVariant,
  expressiveSpring,
  fadeUpVariant,
  staggerContainerVariant,
} from '../utils/motionPresets';

function ToolCard({ tool }: { tool: ToolItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.div
      variants={cardItemVariant}
      whileHover={{ y: -4, scale: 1.04 }}
      transition={expressiveSpring}
      className="p-4 rounded-3xl bg-[var(--surface)] border border-[var(--border)] hover:border-[#5980B1] transition-colors duration-200 flex flex-col items-center justify-center text-center gap-3 shadow-xs"
    >
      <div className="w-10 h-10 flex items-center justify-center">
        {imgFailed ? (
          <span className="w-9 h-9 rounded-xl bg-[#DFE5EC] dark:bg-[#1E2530] text-[#3C5F8D] dark:text-[#8EB2DF] text-xs font-bold flex items-center justify-center">
            {tool.name.slice(0, 2).toUpperCase()}
          </span>
        ) : (
          <img
            src={tool.icon}
            alt={tool.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className={`w-9 h-9 object-contain ${tool.invertInDark ? 'dark:invert' : ''}`}
          />
        )}
      </div>
      <span className="text-xs font-semibold text-[var(--text)] leading-tight">{tool.name}</span>
    </motion.div>
  );
}

export function ToolchainSection() {
  const renderCapabilityIcon = (iconName: CapabilityArea['iconName']) => {
    if (iconName === 'globe') return <Globe className="w-5 h-5" aria-hidden="true" />;
    if (iconName === 'sparkles') return <Sparkles className="w-5 h-5" aria-hidden="true" />;
    return <Settings className="w-5 h-5" aria-hidden="true" />;
  };

  return (
    <>
      <motion.section
        id="toolchain"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        variants={staggerContainerVariant}
        className="max-w-7xl mx-auto px-6 py-16 border-t border-[var(--border)]"
      >
        <motion.div variants={fadeUpVariant} className="space-y-4 mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#DFE5EC] dark:bg-[#1B222C] text-xs font-semibold text-[#3C5F8D] dark:text-[#8EB2DF] uppercase tracking-wider">
            Toolchain
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text)] text-balance">
            Capability areas
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CAPABILITY_AREAS.map((area) => (
            <motion.div
              key={area.title}
              variants={cardItemVariant}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={expressiveSpring}
              className="p-6 rounded-[28px] bg-[var(--surface)] border border-[var(--border)] hover:border-[#5980B1]/70 transition-colors duration-200 space-y-4"
            >
              <div className="flex items-center gap-2.5 text-[#476B98] dark:text-[#8EB2DF]">
                {renderCapabilityIcon(area.iconName)}
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text)]">
                  {area.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[var(--muted-text)]">{area.description}</p>
              <div className="p-3.5 rounded-2xl bg-[var(--surface-tonal)] border border-dashed border-[var(--border)] text-xs font-semibold text-[var(--muted-text)]">
                {area.placeholder}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="tools"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        variants={staggerContainerVariant}
        className="max-w-7xl mx-auto px-6 py-16 border-t border-[var(--border)]"
      >
        <motion.div variants={fadeUpVariant} className="space-y-4 mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#DFE5EC] dark:bg-[#1B222C] text-xs font-semibold text-[#3C5F8D] dark:text-[#8EB2DF] uppercase tracking-wider">
            Tools &amp; Platforms
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text)] text-balance">
            Tools I Work With
          </h2>
        </motion.div>

        <div
          data-testid="tools-grid"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4"
        >
          {TOOLS.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </div>
      </motion.section>
    </>
  );
}
