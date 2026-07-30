/**
 * Rounded, frosted-glass card used as the base surface for every panel.
 */
export default function Card({ children, className = "" }) {
  return (
    <div
      className={`
        bg-card-gradient backdrop-blur-xl border border-white/10
        rounded-3xl shadow-card p-6 animate-pop-in
        ${className}
      `}
    >
      {children}
    </div>
  );
}
