import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";
import Loader from "../components/Loader";
import StarField from "../components/StarField";
import { fetchLeaderboard, subscribeToLeaderboard } from "../database/scores";

const MEDALS = ["🥇", "🥈", "🥉"];

export default function Leaderboard({ player }) {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await fetchLeaderboard(50);
      setRows(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Рейтингни юклаб бўлмади. Интернет алоқасини текширинг.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    // Live updates: every new score saved by any player, anywhere, refreshes
    // this list automatically for everyone currently viewing it.
    const unsubscribe = subscribeToLeaderboard(load);
    return unsubscribe;
  }, [load]);

  return (
    <div className="min-h-dvh flex flex-col items-center px-5 py-8">
      <StarField />
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="font-display text-2xl font-bold text-lantern-gold">
            🏆 ЭНГ КУЧЛИЛАР
          </h1>
          <p className="text-mist/50 text-sm mt-1">Барча ўйинчиларнинг умумий рейтинги</p>
        </div>

        <Card className="p-0 overflow-hidden">
          {isLoading ? (
            <Loader label="Рейтинг юкланмоқда..." />
          ) : error ? (
            <p className="text-wrong text-sm text-center px-5 py-8">{error}</p>
          ) : rows.length === 0 ? (
            <p className="text-mist/50 text-sm text-center px-5 py-8">
              Ҳали ҳеч ким ўйнамаган. Биринчи бўлинг!
            </p>
          ) : (
            <div className="divide-y divide-white/8 max-h-[60vh] overflow-y-auto">
              {rows.map((row, i) => {
                const isMe =
                  player && row.name === player.name && row.surname === player.surname;
                return (
                  <div
                    key={row.id}
                    className={`flex items-center gap-3 px-4 py-3 ${
                      isMe ? "bg-verb-violet/15" : ""
                    }`}
                  >
                    <span className="w-8 text-center font-display font-bold text-mist/70 shrink-0">
                      {MEDALS[i] ?? i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-mist truncate">
                        {row.name} {row.surname}
                      </p>
                      <p className="text-xs text-mist/40">
                        ✅ {row.correct_answers} · ❌ {row.wrong_answers}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-mono font-bold text-lantern-gold">{row.score}</p>
                      <p className="text-xs text-mist/40">⭐ {row.coins}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <div className="mt-6">
          <Button variant="primary" onClick={() => navigate("/game", { replace: true })}>
            🔄 Яна ўйнаш
          </Button>
        </div>
      </div>
    </div>
  );
}
