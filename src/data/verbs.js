// English irregular verbs with Uzbek (Cyrillic) translations.
// Add more entries here any time — the game and its distractor logic
// automatically pick up new verbs, no other code needs to change.
export const VERBS = [
  { en: "be", uz: "бўлмоқ" },
  { en: "beat", uz: "урмоқ" },
  { en: "become", uz: "бўлмоқ (айланмоқ)" },
  { en: "begin", uz: "бошламоқ" },
  { en: "bend", uz: "эгмоқ" },
  { en: "bet", uz: "гаров тикмоқ" },
  { en: "bite", uz: "тишламоқ" },
  { en: "blow", uz: "пуфламоқ" },
  { en: "break", uz: "синдирмоқ" },
  { en: "bring", uz: "олиб келмоқ" },
  { en: "build", uz: "қурмоқ" },
  { en: "burn", uz: "куйдирмоқ" },
  { en: "burst", uz: "портламоқ" },
  { en: "buy", uz: "сотиб олмоқ" },
  { en: "catch", uz: "ушламоқ" },
  { en: "choose", uz: "танламоқ" },
  { en: "come", uz: "келмоқ" },
  { en: "cost", uz: "турмоқ (нархи)" },
  { en: "cut", uz: "кесмоқ" },
  { en: "do", uz: "қилмоқ" },
  { en: "draw", uz: "чизмоқ" },
  { en: "dream", uz: "туш кўрмоқ" },
  { en: "drink", uz: "ичмоқ" },
  { en: "drive", uz: "ҳайдамоқ" },
  { en: "eat", uz: "емоқ" },
  { en: "fall", uz: "йиқилмоқ" },
  { en: "feed", uz: "овқат бермоқ" },
  { en: "feel", uz: "ҳис қилмоқ" },
  { en: "fight", uz: "урушмоқ" },
  { en: "find", uz: "топмоқ" },
  { en: "fly", uz: "учмоқ" },
  { en: "forget", uz: "унутмоқ" },
  { en: "forgive", uz: "кечирмоқ" },
  { en: "freeze", uz: "музламоқ" },
  { en: "get", uz: "олмоқ" },
  { en: "give", uz: "бермоқ" },
  { en: "go", uz: "бормоқ" },
  { en: "grow", uz: "ўсмоқ" },
  { en: "hang", uz: "осмоқ" },
  { en: "have", uz: "эга бўлмоқ" },
  { en: "hear", uz: "эшитмоқ" },
  { en: "hide", uz: "яширмоқ" },
];

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Build a randomized set of multiple-choice questions from the verb list.
 * Each question shows one Uzbek word and 4 shuffled English options
 * (1 correct + 3 random distractors), matching the "бўлмоқ -> be" example.
 *
 * @param {number} count how many questions to generate
 */
export function generateQuestions(count = 10) {
  const pool = shuffle(VERBS).slice(0, Math.min(count, VERBS.length));

  return pool.map((verb) => {
    const distractors = shuffle(VERBS.filter((v) => v.en !== verb.en)).slice(0, 3);
    const options = shuffle([verb.en, ...distractors.map((d) => d.en)]);

    return {
      uzWord: verb.uz,
      correctAnswer: verb.en,
      options,
    };
  });
}
