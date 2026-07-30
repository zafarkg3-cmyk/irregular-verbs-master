import { supabase } from "./supabaseClient";

/**
 * Save one finished game to the cloud `scores` table.
 * The player's name/surname are stored redundantly alongside `player_id`
 * so the leaderboard can be read with a single query and stays readable
 * even if a player's profile is later removed.
 *
 * @param {{
 *   playerId: string,
 *   name: string,
 *   surname: string,
 *   score: number,
 *   coins: number,
 *   correctAnswers: number,
 *   wrongAnswers: number,
 * }} result
 */
export async function saveScore({
  playerId,
  name,
  surname,
  score,
  coins,
  correctAnswers,
  wrongAnswers,
}) {
  const { data, error } = await supabase
    .from("scores")
    .insert([
      {
        player_id: playerId,
        name,
        surname,
        score,
        coins,
        correct_answers: correctAnswers,
        wrong_answers: wrongAnswers,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Fetch the global leaderboard, sorted by highest score first.
 * Every new player sees every other player's best results here.
 *
 * @param {number} limit
 */
export async function fetchLeaderboard(limit = 50) {
  const { data, error } = await supabase
    .from("scores")
    .select("id, name, surname, score, coins, correct_answers, wrong_answers, created_at")
    .order("score", { ascending: false })
    .order("created_at", { ascending: true })
    .limit(limit);

  if (error) throw error;
  return data;
}

/**
 * Subscribe to realtime leaderboard updates so every connected player's
 * screen refreshes automatically the moment anyone finishes a game.
 * Returns an unsubscribe function — call it on component unmount.
 *
 * @param {() => void} onChange
 */
export function subscribeToLeaderboard(onChange) {
  const channel = supabase
    .channel("scores-changes")
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "scores" }, onChange)
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
