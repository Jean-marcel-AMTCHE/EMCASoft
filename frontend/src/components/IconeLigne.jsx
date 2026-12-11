const CHEMINS = {
  temoignage: (
    <>
      <path d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
      <path d="M7 10h10M7 13.5h6" />
    </>
  ),
  formation: (
    <>
      <path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2z" />
      <path d="M12 6v14" />
    </>
  ),
  famille: (
    <>
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M12 17.5s-3.5-2.2-3.5-4.6a2 2 0 0 1 3.5-1.3 2 2 0 0 1 3.5 1.3c0 2.4-3.5 4.6-3.5 4.6z" />
    </>
  ),
  service: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  )
};

export default function IconeLigne({ nom, className = 'nuit-icone' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {CHEMINS[nom]}
    </svg>
  );
}