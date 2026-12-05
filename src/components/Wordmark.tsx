import { DARK_LOGO, LIGHT_LOGO } from '../data/portfolioData';

interface WordmarkProps {
  className?: string;
}

export function Wordmark({ className = 'h-7 w-auto' }: WordmarkProps) {
  return (
    <span className="inline-flex items-center select-none">
      <img
        src={LIGHT_LOGO}
        alt="AssistifySteve"
        className={`${className} object-contain block dark:hidden`}
      />
      <img
        src={DARK_LOGO}
        alt="AssistifySteve"
        className={`${className} object-contain hidden dark:block`}
      />
    </span>
  );
}
