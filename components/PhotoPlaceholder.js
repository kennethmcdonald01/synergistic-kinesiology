export default function PhotoPlaceholder({ label = "Add a photo here", className = "" }) {
  return (
    <div
      className={`flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-forest-200 bg-forest-50 text-center ${className}`}
    >
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-forest-400">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="8.5" cy="10" r="1.5" fill="currentColor" />
        <path d="M3 16l5-4 4 3 4-4 5 5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <p className="max-w-[14rem] text-sm text-forest-600">{label}</p>
    </div>
  );
}
