import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";
import StarField from "../components/StarField";

export default function Result({ player }) {
  const { state } = useLocation();
  const navigate = useNavigate();

  // If someone lands here directly (e.g. page refresh) without a finished
  // game in state, send them back to start a new one instead of showing
  // an empty results page.
  useEffect(() => {
    if (!state) navigate("/game", { replace: true });
  }, [state, navigate]);

  if (!state) return null;

  const { score, coins, correctAnswers, wrongAnswers } = state;

  return (
    <div className="min-h-dvh flex items-center justify-center px-5 py-10">
      <StarField />
      <Card className="w-full max-w-sm text-center">
        <div className="text-5xl mb-3">🎉</div>
        <h1 className="font-display text-2xl font-bold text-lantern-gold mb-1">
          Табриклаймиз!
        </h1>
        <p className="text-mist/70 mb-6">
          {player?.name} {player?.surname}
        </p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <StatBlock icon="✅" label="Тўғри жавоблар" value={correctAnswers} accent="text-correct" />
          <StatBlock icon="❌" label="Хато жавоблар" value={wrongAnswers} accent="text-wrong" />
          <StatBlock icon="⭐" label="Тангалар" value={coins} accent="text-lantern-gold" />
          <StatBlock icon="🏆" label="Якуний балл" value={score} accent="text-verb-violet" />
        </div>

        <div className="flex flex-col gap-3">
          <Button variant="gold" onClick={() => navigate("/leaderboard")}>
            🏆 Умумий рейтингни кўриш
          </Button>
          <Button variant="ghost" onClick={() => navigate("/game", { replace: true })}>
            🔄 Қайта бошлаш
          </Button>
        </div>
      </Card>
    </div>
  );
}

function StatBlock({ icon, label, value, accent }) {
  return (
    <div className="bg-white/6 border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-1">
      <span className="text-xl">{icon}</span>
      <span className={`font-mono text-2xl font-bold ${accent}`}>{value}</span>
      <span className="text-[11px] text-mist/50 leading-tight text-center">{label}</span>
    </div>
  );
}
