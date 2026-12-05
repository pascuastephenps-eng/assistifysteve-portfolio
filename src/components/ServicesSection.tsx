import { motion } from 'motion/react';
import { Globe, Laptop, Network } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';
import {
  cardItemVariant,
  expressiveSpring,
  fadeUpVariant,
  staggerContainerVariant,
} from '../utils/motionPresets';

export function ServicesSection() {
  const renderIcon = (iconName: ServiceItem['iconName']) => {
    if (iconName === 'globe') return <Globe className="w-6 h-6" aria-hidden="true" />;
    if (iconName === 'network') return <Network className="w-6 h-6" aria-hidden="true" />;
    return <Laptop className="w-6 h-6" aria-hidden="true" />;
  };

  return (
    <motion.section
      id="services"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={staggerContainerVariant}
      className="max-w-7xl mx-auto px-6 py-16 border-t border-[var(--border)]"
    >
      <motion.div variants={fadeUpVariant} className="space-y-4 mb-10">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#DFE5EC] dark:bg-[#1B222C] text-xs font-semibold text-[#3C5F8D] dark:text-[#8EB2DF] uppercase tracking-wider">
          Services
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text)] text-balance">
          Focused support for small teams &amp; solo providers
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service, index) => (
          <motion.article
            key={service.id}
            variants={cardItemVariant}
            whileHover={{ y: -5, scale: 1.01 }}
            transition={expressiveSpring}
            className={`p-7 rounded-[28px] bg-[var(--surface)] border border-[var(--border)] hover:border-[#5980B1] transition-colors duration-200 space-y-4 flex flex-col justify-between ${
              index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
            }`}
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#DFE5EC]/80 dark:bg-[#1E2530] flex items-center justify-center text-[#476B98] dark:text-[#8EB2DF]">
                {renderIcon(service.iconName)}
              </div>
              <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text)]">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--muted-text)]">
                {service.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-[#DFE5EC] dark:bg-[#1E2530] text-[#17212F] dark:text-[#DFE5EC] text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
