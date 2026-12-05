import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code2, Globe, Terminal, Wrench } from 'lucide-react';
import { FLOW_NODES, type FlowNode } from '../data/portfolioData';
import {
  cardItemVariant,
  expressiveSpring,
  fadeUpVariant,
  staggerContainerVariant,
} from '../utils/motionPresets';
import { Wordmark } from './Wordmark';

export function HeroSection() {
  const [selectedNode, setSelectedNode] = useState<FlowNode['id'] | null>(null);

  const activeNode = FLOW_NODES.find((node) => node.id === selectedNode) || null;

  const renderNodeIcon = (iconName: FlowNode['iconName']) => {
    if (iconName === 'globe') return <Globe className="w-5 h-5" aria-hidden="true" />;
    if (iconName === 'code') return <Code2 className="w-5 h-5" aria-hidden="true" />;
    return <Wrench className="w-5 h-5" aria-hidden="true" />;
  };

  return (
    <section className="max-w-7xl mx-auto px-6 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainerVariant}
          className="lg:col-span-6 space-y-6"
        >
          <motion.div
            variants={fadeUpVariant}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] shadow-xs"
          >
            <span
              className="w-2.5 h-2.5 rounded-full bg-[#168A5B] dark:bg-[#34D399] shrink-0"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold tracking-wide text-[var(--text)]">
              Available for Small Businesses &amp; Solo Providers
            </span>
          </motion.div>

          <motion.div variants={fadeUpVariant} className="space-y-4">
            <p className="text-sm font-semibold text-[#476B98] dark:text-[#8EB2DF] tracking-wide">
              Virtual Assistant, Vibe Coder &amp; AI Web Developer
            </p>
            <h1 className="font-display">
              <span className="sr-only">AssistifySteve</span>
              <Wordmark className="h-[52px] sm:h-[64px] md:h-[78px] w-auto" />
            </h1>
            <p className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--muted-text)]">
              Simplify. Organize. Automate. Assistified.
            </p>
          </motion.div>

          <motion.p
            variants={fadeUpVariant}
            className="text-base sm:text-lg leading-relaxed text-[var(--muted-text)] max-w-xl"
          >
            Practical, dependable AI-assisted web development and day-to-day IT support tailored for
            small businesses and solo providers who need their digital tools to just work.
          </motion.p>

          <motion.div variants={fadeUpVariant} className="flex flex-wrap items-center gap-4 pt-2">
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={expressiveSpring}
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#5980B1] hover:bg-[#496D9B] text-white text-sm font-medium whitespace-nowrap shrink-0 shadow-md shadow-[#5980B1]/20 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={expressiveSpring}
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#DFE5EC] dark:hover:bg-white/10 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              <span>Get in Touch</span>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...expressiveSpring, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <div className="rounded-[28px] bg-[var(--surface)] border border-[var(--border)] shadow-lg shadow-[#17212F]/5 dark:shadow-black/30 overflow-hidden">
            <div className="h-11 px-5 flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-tonal)]">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--border)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--border)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--border)]" />
              </div>
              <span className="text-xs font-medium text-[var(--muted-text)]">
                assistifysteve.webvi.be
              </span>
              <span className="w-8" aria-hidden="true" />
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#476B98] dark:text-[#8EB2DF]">
                  Operational Flow
                </span>
                <span className="px-3 py-1 rounded-full bg-[#DFE5EC] dark:bg-[#1E2530] text-[#17212F] dark:text-[#DFE5EC] text-xs font-semibold">
                  AI + IT
                </span>
              </div>

              <motion.div
                variants={staggerContainerVariant}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch"
              >
                {FLOW_NODES.map((node) => {
                  const isActive = selectedNode === node.id;
                  return (
                    <motion.button
                      key={node.id}
                      type="button"
                      variants={cardItemVariant}
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={expressiveSpring}
                      onClick={() => setSelectedNode((prev) => (prev === node.id ? null : node.id))}
                      aria-pressed={isActive}
                      className={`text-left p-4 rounded-3xl border transition-colors duration-150 space-y-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${
                        isActive
                          ? 'bg-[#DFE5EC]/60 dark:bg-[#1E2631] border-[#5980B1]'
                          : 'bg-[var(--surface-tonal)] border-[var(--border)] hover:border-[#5980B1]/70'
                      }`}
                    >
                      <span className="inline-flex text-[#476B98] dark:text-[#8EB2DF]">
                        {renderNodeIcon(node.iconName)}
                      </span>
                      <p className="text-sm font-semibold text-[var(--text)]">{node.title}</p>
                      <p className="text-xs leading-relaxed text-[var(--muted-text)]">{node.desc}</p>
                    </motion.button>
                  );
                })}
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={expressiveSpring}
                className="p-4 rounded-3xl bg-[#DFE5EC]/45 dark:bg-[#1B1E24] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <Terminal
                    className="w-5 h-5 text-[#476B98] dark:text-[#8EB2DF] shrink-0 mt-0.5 sm:mt-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[var(--text)]">
                      {activeNode ? activeNode.title : 'Ready for your next step'}
                    </p>
                    <p className="text-xs text-[var(--muted-text)]">
                      {activeNode
                        ? activeNode.previewSummary
                        : 'Websites, workflows, and everyday tech troubleshooting'}
                    </p>
                  </div>
                </div>
                <a
                  href="#quiz"
                  className="self-start sm:self-center shrink-0 px-3.5 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-xs font-semibold text-[#476B98] dark:text-[#8EB2DF] hover:bg-[#DFE5EC]/70 dark:hover:bg-white/10 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  Take Quiz →
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
