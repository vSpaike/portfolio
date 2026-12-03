import { useTranslation } from 'react-i18next';

function Language() {
  const { i18n, t } = useTranslation();
  const isFrench = i18n.resolvedLanguage === 'fr';

  return (
    <button
      type="button"
      aria-label={isFrench ? t('language.switchToEnglish') : t('language.switchToFrench')}
      onClick={() => {
        void i18n.changeLanguage(isFrench ? 'en' : 'fr');
      }}
      className="btn btn-ghost flex h-12 items-center gap-2 rounded-full border border-white/15 bg-black/40 px-5 text-sm font-semibold text-white/80 backdrop-blur-md transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-cyan-200/50 hover:bg-cyan-300/10 hover:text-cyan-100 active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/60"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5"
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M3 12h18M12 3c2.25 2.48 3.38 5.48 3.38 9S14.25 18.52 12 21c-2.25-2.48-3.38-5.48-3.38-9S9.75 5.48 12 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span>{isFrench ? 'FR' : 'EN'}</span>
    </button>
  );
}

export default Language;