import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { QUIZ_QUESTIONS } from '../data/portfolioData';
import {
  computeQuizRecommendation,
  isQuizComplete,
  type QuizAnswers,
  type QuizChoice,
  type QuizRecommendation,
} from '../utils/portfolioLogic';
import { expressiveSpring, fadeUpVariant } from '../utils/motionPresets';

const INITIAL_ANSWERS: QuizAnswers = { q1: '', q2: '', q3: '' };

export function QuizSection() {
  const [answers, setAnswers] = useState<QuizAnswers>(INITIAL_ANSWERS);
  const [result, setResult] = useState<QuizRecommendation | null>(null);
  const [validationMessage, setValidationMessage] = useState('');

  const handleSelect = (question: keyof QuizAnswers, value: QuizChoice) => {
    setAnswers((prev) => ({ ...prev, [question]: value }));
    if (validationMessage) setValidationMessage('');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isQuizComplete(answers)) {
      setValidationMessage('Please select an answer for all 3 questions first.');
      setResult(null);
      return;
    }

    const recommendation = computeQuizRecommendation(answers);
    setValidationMessage('');
    setResult(recommendation);
  };

  const handleReset = () => {
    setAnswers(INITIAL_ANSWERS);
    setResult(null);
    setValidationMessage('');
  };

  return (
    <motion.section
      id="quiz"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={fadeUpVariant}
      className="max-w-7xl mx-auto px-6 py-16 border-t border-[var(--border)]"
    >
      <div className="max-w-3xl mx-auto">
        <div className="space-y-4 mb-8 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#DFE5EC] dark:bg-[#1B222C] text-xs font-semibold text-[#3C5F8D] dark:text-[#8EB2DF] uppercase tracking-wider">
            Client-Fit Quiz
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--text)] text-balance">
            What kind of help do you need?
          </h2>
          <p className="text-base text-[var(--muted-text)]">
            Answer 3 quick questions in your browser. Nothing is stored or transmitted.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          id="fit-quiz-form"
          className="p-6 md:p-8 rounded-[28px] bg-[var(--surface)] border border-[var(--border)] space-y-6"
        >
          {QUIZ_QUESTIONS.map((q) => (
            <fieldset key={q.name} className="space-y-3">
              <legend className="text-sm font-semibold text-[var(--text)]">{q.legend}</legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {q.options.map((opt) => {
                  const isChecked = answers[q.name] === opt.value;
                  return (
                    <motion.label
                      key={opt.value}
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      transition={expressiveSpring}
                      className={`flex items-center gap-2.5 p-3.5 rounded-2xl border cursor-pointer transition-colors duration-150 ${
                        isChecked
                          ? 'bg-[#DFE5EC]/60 dark:bg-[#1E2631] border-[#5980B1]'
                          : 'bg-[var(--surface-tonal)] border-[var(--border)] hover:bg-[#DFE5EC]/40 dark:hover:bg-white/5'
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.name}
                        value={opt.value}
                        checked={isChecked}
                        onChange={() => handleSelect(q.name, opt.value)}
                        className="w-4 h-4 accent-[#5980B1] shrink-0"
                      />
                      <span className="text-sm text-[var(--text)]">{opt.label}</span>
                    </motion.label>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <AnimatePresence>
            {validationMessage && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                role="alert"
                className="text-sm font-medium text-[#BA1A1A] dark:text-[#FCA5A5]"
              >
                {validationMessage}
              </motion.p>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={expressiveSpring}
              type="submit"
              className="px-6 py-3 rounded-full bg-[#5980B1] hover:bg-[#496D9B] text-white text-sm font-medium whitespace-nowrap shadow-md shadow-[#5980B1]/20 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              See Recommendation
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={expressiveSpring}
              type="button"
              id="quiz-reset"
              onClick={handleReset}
              className="px-5 py-3 rounded-full bg-[var(--surface-tonal)] border border-[var(--border)] text-[var(--text)] text-sm font-medium whitespace-nowrap hover:bg-[#DFE5EC] dark:hover:bg-white/10 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              Reset
            </motion.button>
          </div>

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={expressiveSpring}
                id="quiz-result"
                role="status"
                aria-live="polite"
                className="p-5 rounded-3xl bg-[#DFE5EC]/55 dark:bg-[#1B222C] border border-[#5980B1]/40 space-y-2"
              >
                <p
                  id="quiz-result-title"
                  className="font-display text-lg font-semibold text-[#3C5F8D] dark:text-[#8EB2DF]"
                >
                  {result.title}
                </p>
                <p id="quiz-result-desc" className="text-sm leading-relaxed text-[var(--text)]">
                  {result.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </motion.section>
  );
}
