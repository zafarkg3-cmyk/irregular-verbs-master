/**
 * The game's signature visual: a glowing "lantern" ring that burns down as
 * the 15-second timer counts to zero. It doubles as the required progress
 * indicator for the question timer (not just decoration).
 */
export default function TimerRing({ timeLeft, total }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.max(timeLeft / total, 0);
  const offset = circumference * (1 - ratio);
  const isUrgent = timeLeft <= 5;

  return (
    <div className="relative w-24 h-24 shrink-0">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="8"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={isUrgent ? "#FF6B7A" : "#FDC55A"}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`transition-all duration-1000 ease-linear ${
            isUrgent ? "drop-shadow-[0_0_10px_rgba(255,107,122,0.8)]" : "drop-shadow-[0_0_10px_rgba(253,197,90,0.7)]"
          }`}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={`font-mono text-2xl font-bold ${
            isUrgent ? "text-wrong animate-pulse" : "text-lantern-gold"
          }`}
        >
          {timeLeft}
        </span>
      </div>
    </div>
  );
}
