import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ExternalLink, Mail } from 'lucide-react';
import {
  validateContactForm,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import { expressiveSpring, fadeUpVariant } from '../utils/motionPresets';

const INITIAL_FORM: ContactFormValues = { name: '', email: '', message: '' };

export function ContactSection() {
  const [form, setForm] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <motion.section
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={fadeUpVariant}
      className="max-w-7xl mx-auto px-6 py-16 border-t border-[var(--border)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#DFE5EC] dark:bg-[#1B222C] text-xs font-semibold text-[#3C5F8D] dark:text-[#8EB2DF] uppercase tracking-wider">
              Contact
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text)]">
              Let&apos;s connect
            </h2>
            <p className="text-base text-[var(--muted-text)]">
              Reach out directly via email or explore the websites below.
            </p>
          </div>

          <div className="space-y-4">
            <motion.div
              whileHover={{ y: -3, scale: 1.01 }}
              transition={expressiveSpring}
              className="p-5 rounded-3xl bg-[var(--surface)] border border-[var(--border)] space-y-2"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted-text)]">
                Work Emails
              </p>
              <div className="space-y-1.5">
                <a
                  href="mailto:steve@webvi.be"
                  className="flex items-center gap-2 text-base font-medium text-[#476B98] dark:text-[#8EB2DF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>steve@webvi.be</span>
                </a>
                <a
                  href="mailto:pascua.stephen.va@gmail.com"
                  className="flex items-center gap-2 text-base font-medium text-[#476B98] dark:text-[#8EB2DF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>pascua.stephen.va@gmail.com</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -3, scale: 1.01 }}
              transition={expressiveSpring}
              className="p-5 rounded-3xl bg-[var(--surface)] border border-[var(--border)] space-y-2"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted-text)]">
                Websites
              </p>
              <div className="space-y-1.5">
                <a
                  href="https://webvi.be"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-base font-medium text-[#476B98] dark:text-[#8EB2DF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>webvi.be</span>
                </a>
                <a
                  href="https://assistifysteve.webvi.be"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-base font-medium text-[#476B98] dark:text-[#8EB2DF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>assistifysteve.webvi.be</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            id="demo-contact-form"
            className="p-6 md:p-8 rounded-[28px] bg-[var(--surface)] border border-[var(--border)] space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text)]">
                Send a Message
              </h3>
              <span className="px-3 py-1 rounded-full bg-[#DFE5EC] dark:bg-[#1E2530] text-[#17212F] dark:text-[#DFE5EC] text-xs font-semibold">
                Demo Interaction
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[var(--text)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-tonal)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted-text)] focus:outline-none focus:border-[#5980B1] focus:ring-2 focus:ring-[#5980B1]/40 transition-colors"
                />
                {errors.name && (
                  <p role="alert" className="text-xs font-medium text-[#BA1A1A] dark:text-[#FCA5A5]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[var(--text)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-tonal)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted-text)] focus:outline-none focus:border-[#5980B1] focus:ring-2 focus:ring-[#5980B1]/40 transition-colors"
                />
                {errors.email && (
                  <p role="alert" className="text-xs font-medium text-[#BA1A1A] dark:text-[#FCA5A5]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[var(--text)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="Tell me about your website or IT support needs..."
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-tonal)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted-text)] focus:outline-none focus:border-[#5980B1] focus:ring-2 focus:ring-[#5980B1]/40 transition-colors"
              />
              {errors.message && (
                <p role="alert" className="text-xs font-medium text-[#BA1A1A] dark:text-[#FCA5A5]">
                  {errors.message}
                </p>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={expressiveSpring}
              type="submit"
              className="px-6 py-3 rounded-full bg-[#5980B1] hover:bg-[#496D9B] text-white text-sm font-medium whitespace-nowrap shadow-md shadow-[#5980B1]/20 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              Submit Demo Message
            </motion.button>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={expressiveSpring}
                  id="contact-demo-status"
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-3xl bg-[#DFE5EC]/55 dark:bg-[#1B222C] border border-[#5980B1]/40 text-sm text-[var(--text)] flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#168A5B] dark:text-[#34D399] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Demo confirmation: Your message preview was recorded locally in this browser. No
                    data was sent or stored. Please use{' '}
                    <a
                      href="mailto:steve@webvi.be"
                      className="text-[#3C5F8D] dark:text-[#8EB2DF] font-medium underline"
                    >
                      steve@webvi.be
                    </a>{' '}
                    for real inquiries.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </motion.section>
  );
}
