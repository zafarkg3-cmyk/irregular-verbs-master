import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";
import StatPill from "../components/StatPill";
import ProgressBar from "../components/ProgressBar";
import TimerRing from "../components/TimerRing";
import OptionButton from "../components/OptionButton";
import StarField from "../components/StarField";
import { useTimer } from "../hooks/useTimer";
import { useSound } from "../hooks/useSound";
import { generateQuestions } from "../data/verbs";
import { saveScore } from "../database/scores";

const QUESTION_COUNT = 10;
const TIME_PER_QUESTION = 15;

export default function Game({ player }) {
  const navigate = useNavigate();
  const { playCorrect, playWrong, playClick, playCoin } = useSound();

  const [questions] = useState(() => generateQuestions(QUESTION_COUNT));
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [showCoin, setShowCoin] = useState(false);

  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  const question = questions[index];
  const isLastQuestion = index === questions.length - 1;

  const handleExpire = useCallback(() => {
    if (!answered) {
      setAnswered(true);
      setSelected(null); // no option chosen — time simply ran out
      setWrongCount((c) => c + 1);
      playWrong();
    }
  }, [answered, playWrong]);

  const timeLeft = useTimer(TIME_PER_QUESTION, handleExpire, !answered, index);

  function handleSelect(option) {
    if (answered) return;
    playClick();
    setSelected(option);
    setAnswered(true);

    if (option === question.correctAnswer) {
      setScore((s) => s + 1);
      setCoins((c) => c + 1);
      setCorrectCount((c) => c + 1);
      setShowCoin(true);
      playCorrect();
      setTimeout(() => setShowCoin(false), 700);
      setTimeout(playCoin, 150);
    } else {
      setWrongCount((c) => c + 1);
      playWrong();
    }
  }

  async function handleNext() {
    if (!isLastQuestion) {
      setIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
      return;
    }

    // Final question answered — save the completed game to the cloud and
    // move to the results screen.
    setIsSaving(true);
    const finalResult = {
      score,
      coins,
      correctAnswers: correctCount,
      wrongAnswers: wrongCount,
    };

    try {
      await saveScore({
        playerId: player.id,
        name: player.name,
        surname: player.surname,
        ...finalResult,
      });
    } catch (err) {
      console.error("Natijani saqlashda xatolik:", err);
      // Still let the player see their result even if the cloud save failed —
      // they just won't appear on the leaderboard until connectivity returns.
    } finally {
      setIsSaving(false);
      navigate("/result", { state: finalResult });
    }
  }

  const optionStatus = useMemo(() => {
    return question.options.map((option) => {
      if (!answered) return "idle";
      if (option === question.correctAnswer) return "correct";
      if (option === selected) return "wrong";
      return "faded";
    });
  }, [answered, question, selected]);

  return (
    <div className="min-h-dvh flex flex-col px-5 py-6 max-w-md mx-auto w-full">
      <StarField />

      {/* Top stats bar */}
      <div className="flex items-center justify-between gap-2 mb-5">
        <StatPill icon="🏆" value={score} />
        <StatPill icon="⭐" value={coins} />
        <StatPill icon="❤️" value={`${correctCount}/${correctCount + wrongCount}`} />
      </div>

      <div className="mb-6">
        <ProgressBar current={index + 1} total={questions.length} />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <TimerRing timeLeft={timeLeft} total={TIME_PER_QUESTION} />

        <Card className="w-full relative overflow-visible">
          {showCoin && (
            <span className="absolute -top-2 right-6 text-2xl animate-coin-float pointer-events-none">
              ⭐+1
            </span>
          )}
          <p className="text-center text-mist/50 text-xs font-semibold tracking-wide uppercase mb-2">
            Ушбу сўзнинг инглизча феълини топинг
          </p>
          <p className="text-center font-display text-3xl font-bold text-lantern-gold mb-1">
            «{question.uzWord}»
          </p>
        </Card>

        <div className="w-full flex flex-col gap-3">
          {question.options.map((option, i) => (
            <OptionButton
              key={option}
              option={option}
              index={i}
              status={optionStatus[i]}
              disabled={answered}
              onClick={() => handleSelect(option)}
            />
          ))}
        </div>
      </div>

      <div className="mt-6">
        <Button variant="primary" disabled={!answered || isSaving} onClick={handleNext}>
          {isSaving
            ? "Сақланмоқда..."
            : isLastQuestion
            ? "🏁 Ўйинни якунлаш"
            : "Кейинги савол ➜"}
        </Button>
      </div>
    </div>
  );
}
