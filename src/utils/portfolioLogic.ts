export type ThemeMode = 'light' | 'dark' | 'system';

export const THEME_MODES: readonly ThemeMode[] = ['light', 'dark', 'system'];

export function getNextThemeMode(current: ThemeMode): ThemeMode {
  const index = THEME_MODES.indexOf(current);
  if (index === -1) return 'light';
  return THEME_MODES[(index + 1) % THEME_MODES.length];
}

export function resolveIsDark(mode: ThemeMode, systemPrefersDark: boolean): boolean {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  return systemPrefersDark;
}

export function isValidThemeMode(value: string | null | undefined): value is ThemeMode {
  return value === 'light' || value === 'dark' || value === 'system';
}

export type QuizChoice = 'web' | 'it' | 'both' | '';

export interface QuizAnswers {
  q1: QuizChoice;
  q2: QuizChoice;
  q3: QuizChoice;
}

export interface QuizRecommendation {
  category: 'web' | 'it' | 'both';
  title: string;
  description: string;
}

export function isQuizComplete(answers: QuizAnswers): boolean {
  return Boolean(answers.q1 && answers.q2 && answers.q3);
}

export function computeQuizRecommendation(answers: QuizAnswers): QuizRecommendation | null {
  if (!isQuizComplete(answers)) {
    return null;
  }

  const counts: Record<'web' | 'it' | 'both', number> = {
    web: 0,
    it: 0,
    both: 0,
  };

  const values: Array<QuizChoice> = [answers.q1, answers.q2, answers.q3];
  for (const val of values) {
    if (val === 'web' || val === 'it' || val === 'both') {
      counts[val] += 1;
    }
  }

  if (counts.web > counts.it && counts.web >= counts.both) {
    return {
      category: 'web',
      title: 'Suggested Fit: Website Help',
      description:
        'AI-assisted web development is your best starting point to create or refresh a clean, responsive site.',
    };
  }

  if (counts.it > counts.web && counts.it >= counts.both) {
    return {
      category: 'it',
      title: 'Suggested Fit: IT Support',
      description:
        'Day-to-day IT support, network/system management, and computer troubleshooting will give you the most immediate relief.',
    };
  }

  return {
    category: 'both',
    title: 'Suggested Fit: Both Website Help & IT Support',
    description:
      'A combined approach fits best—building or updating your web presence while keeping your systems and computers running smoothly.',
  };
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
