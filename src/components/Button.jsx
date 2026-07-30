const VARIANTS = {
  primary:
    "bg-violet-gradient text-white shadow-glow hover:brightness-110 active:scale-[0.98]",
  gold: "bg-gold-gradient text-night-deep shadow-goldGlow hover:brightness-105 active:scale-[0.98]",
  ghost:
    "bg-white/5 text-mist border border-white/15 hover:bg-white/10 active:scale-[0.98]",
};

/**
 * Big, thumb-friendly game button used across every screen.
 */
export default function Button({
  children,
  onClick,
  variant = "primary",
  type = "button",
  disabled = false,
  className = "",
  fullWidth = true,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${fullWidth ? "w-full" : ""}
        rounded-2xl px-6 py-4 font-display text-lg font-semibold tracking-wide
        transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed
        ${VARIANTS[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}
