// Marca: tres barras apiladas, como las capas de una página.
export default function Mark({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden className={className}>
      <rect x="3" y="4" width="18" height="4" rx="1.5" fill="currentColor" />
      <rect x="3" y="10" width="13" height="4" rx="1.5" fill="currentColor" opacity="0.55" />
      <rect x="3" y="16" width="8" height="4" rx="1.5" fill="rgb(var(--c-accent))" />
    </svg>
  );
}
