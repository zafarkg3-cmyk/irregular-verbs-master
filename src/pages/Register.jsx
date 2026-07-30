import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";
import StarField from "../components/StarField";
import { createPlayer } from "../database/players";

export default function Register({ onRegistered }) {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !surname.trim()) {
      setError("Илтимос, исм ва фамилиянгизни киритинг.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    try {
      const player = await createPlayer({ name, surname });
      onRegistered(player);
      navigate("/game");
    } catch (err) {
      console.error(err);
      setError(
        "Профиль яратишда хатолик юз берди. Интернет улангани ва Supabase созламалари тўғрилигини текширинг."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-dvh flex items-center justify-center px-5 py-10">
      <StarField />
      <Card className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-20 h-20 rounded-2xl bg-gold-gradient shadow-goldGlow flex items-center justify-center text-4xl mb-4">
            🏮
          </div>
          <h1 className="font-display text-2xl font-bold text-mist leading-tight">
            IRREGULAR VERBS
            <br />
            <span className="text-lantern-gold">MASTER</span>
          </h1>
          <p className="text-mist/60 text-sm mt-2">
            Инглизча нотўғри феълларни ўрганинг ва глобал рейтингда ғолиб бўлинг!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-mist/80">Исмингиз</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Масалан: Азиз"
              className="rounded-xl bg-white/8 border border-white/15 px-4 py-3 text-mist placeholder:text-mist/30 outline-none focus:border-lantern-gold transition-colors"
              maxLength={40}
              autoComplete="given-name"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-mist/80">Фамилиянгиз</span>
            <input
              type="text"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              placeholder="Масалан: Каримов"
              className="rounded-xl bg-white/8 border border-white/15 px-4 py-3 text-mist placeholder:text-mist/30 outline-none focus:border-lantern-gold transition-colors"
              maxLength={40}
              autoComplete="family-name"
            />
          </label>

          {error && (
            <p className="text-wrong text-sm bg-wrong/10 border border-wrong/30 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <Button type="submit" variant="gold" disabled={isSubmitting} className="mt-2">
            {isSubmitting ? "Юкланмоқда..." : "🎮 Ўйинни бошлаш"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
