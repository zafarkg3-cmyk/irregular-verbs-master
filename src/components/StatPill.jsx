/**
 * Compact pill for a labelled stat (⭐ coins, 🏆 score, etc.) used in the
 * top bar during gameplay and on the results screen.
 */
export default function StatPill({ icon, value, label, className = "" }) {
  return (
    <div
      className={`flex items-center gap-1.5 bg-white/8 border border-white/10 rounded-full px-3.5 py-1.5 ${className}`}
    >
      <span className="text-base leading-none">{icon}</span>
      <span className="font-mono font-bold text-mist leading-none">{value}</span>
      {label && <span className="text-xs text-mist/60 leading-none">{label}</span>}
    </div>
  );
}
