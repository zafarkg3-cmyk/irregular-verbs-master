/**
 * Slim linear progress bar showing how far through the quiz the player is
 * (question number / total questions).
 */
export default function ProgressBar({ current, total }) {
  const percent = Math.min((current / total) * 100, 100);

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs font-body font-semibold text-mist/60 mb-1.5">
        <span>📚 Савол {current}/{total}</span>
        <span>{Math.round(percent)}%</span>
      </div>
      <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-gold-gradient transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
