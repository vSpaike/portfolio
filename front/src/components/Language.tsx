function Language() {
  return (
    <button
      type="button"
      aria-label="Changer la langue"
      title="Sélection de la langue bientôt disponible"
      className="btn btn-ghost flex h-12 items-center gap-2 rounded-full border border-white/15 bg-black/40 px-5 text-sm font-semibold text-white/80 backdrop-blur-md hover:border-white/30 hover:bg-white/10"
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
      <span>FR</span>
    </button>
  );
}

export default Language;