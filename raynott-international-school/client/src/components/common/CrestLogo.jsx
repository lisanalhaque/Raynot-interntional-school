import './CrestLogo.css';

export const CrestLogo = ({ size = 'md' }) => {
  return (
    <svg
      className={`crest-logo crest-logo--${size}`}
      viewBox="0 0 64 64"
      width="48"
      height="48"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M32 4 L56 12 V30 C56 45 45 55 32 60 C19 55 8 45 8 30 V12 Z"
        fill="#0f2c59"
        stroke="#f97316"
        strokeWidth="3"
      />
      <path
        d="M18 24 Q25 18 32 23 Q39 18 46 24 V40 Q39 36 32 40 Q25 36 18 40 Z"
        fill="#ffffff"
      />
      <path d="M32 23 V40" stroke="#0f2c59" strokeWidth="2" />
      <circle cx="32" cy="14" r="3.5" fill="#f97316" />
      <path d="M22 46 H42" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
};
