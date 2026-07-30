const LETTERS = ["A", "B", "C", "D"];

/**
 * One multiple-choice option (A/B/C/D). Handles the three visual states a
 * button can be in once the player has answered: correct, wrong-selected,
 * or neutral/disabled.
 */
export default function OptionButton({ option, index, status, onClick, disabled }) {
  const letter = LETTERS[index] ?? index + 1;

  const stateClasses = {
    idle: "bg-white/6 border-white/12 hover:bg-white/12 hover:border-verb-violet/60",
    correct: "bg-correct/20 border-correct text-correct animate-correct-pulse",
    wrong: "bg-wrong/20 border-wrong text-wrong animate-wrong-shake",
    faded: "bg-white/4 border-white/8 opacity-40",
  }[status];

  const letterClasses = {
    idle: "bg-white/10 text-mist",
    correct: "bg-correct text-night-deep",
    wrong: "bg-wrong text-night-deep",
    faded: "bg-white/10 text-mist/50",
  }[status];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center gap-3 w-full rounded-2xl border-2 px-4 py-4
        text-left transition-colors duration-200 disabled:cursor-default
        ${stateClasses}
      `}
    >
      <span
        className={`flex items-center justify-center w-8 h-8 rounded-full font-display font-bold text-sm shrink-0 ${letterClasses}`}
      >
        {letter}
      </span>
      <span className="font-display text-lg font-semibold">{option}</span>
      {status === "correct" && <span className="ml-auto text-xl">✅</span>}
      {status === "wrong" && <span className="ml-auto text-xl">❌</span>}
    </button>
  );
}
