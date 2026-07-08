export default function BreathRings({ className = "" }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="200" cy="200" r="70" fill="none" stroke="#c08a2e" strokeWidth="1.5" className="animate-breathe" style={{ transformOrigin: "200px 200px" }} />
      <circle cx="200" cy="200" r="120" fill="none" stroke="#4f7d6c" strokeWidth="1.5" className="animate-breathe-slow" style={{ transformOrigin: "200px 200px" }} />
      <circle cx="200" cy="200" r="170" fill="none" stroke="#8fa998" strokeWidth="1" className="animate-breathe-slower" style={{ transformOrigin: "200px 200px" }} />
      <circle cx="200" cy="200" r="6" fill="#173029" />
    </svg>
  );
}
