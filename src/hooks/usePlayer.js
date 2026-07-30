import { useCallback, useState } from "react";

const STORAGE_KEY = "ivm_current_player";

/**
 * Keeps the current player's cloud profile (id, name, surname) in
 * localStorage so it survives page reloads and the PWA being reopened.
 */
export function usePlayer() {
  const [player, setPlayerState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const setPlayer = useCallback((next) => {
    setPlayerState(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // localStorage may be unavailable (e.g. private browsing) — the game
      // still works for the current session, it just won't remember it.
    }
  }, []);

  const clearPlayer = useCallback(() => {
    setPlayerState(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  return { player, setPlayer, clearPlayer };
}
