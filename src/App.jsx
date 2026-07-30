import { Navigate, Route, Routes } from "react-router-dom";
import Register from "./pages/Register";
import Game from "./pages/Game";
import Result from "./pages/Result";
import Leaderboard from "./pages/Leaderboard";
import { usePlayer } from "./hooks/usePlayer";

export default function App() {
  const { player, setPlayer } = usePlayer();

  return (
    <div className="bg-night-gradient min-h-dvh w-full">
      <Routes>
        <Route path="/" element={<Register onRegistered={setPlayer} />} />

        <Route
          path="/game"
          element={player ? <Game player={player} /> : <Navigate to="/" replace />}
        />

        <Route
          path="/result"
          element={player ? <Result player={player} /> : <Navigate to="/" replace />}
        />

        <Route
          path="/leaderboard"
          element={player ? <Leaderboard player={player} /> : <Navigate to="/" replace />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
