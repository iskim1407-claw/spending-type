import { useState, useRef, useCallback } from "react";
import { questions } from "./data/questions";
import { calculateType } from "./data/results";
import type { SpendingType } from "./data/results";
import { toPng } from "html-to-image";

type Screen = "intro" | "quiz" | "result";

function App() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [result, setResult] = useState<SpendingType | null>(null);
  const [fade, setFade] = useState(true);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleStart = () => {
    setScores({});
    setCurrentQ(0);
    setScreen("quiz");
    setFade(true);
  };

  const handleAnswer = (optionScores: Record<string, number>) => {
    const newScores = { ...scores };
    for (const [key, val] of Object.entries(optionScores)) {
      newScores[key] = (newScores[key] || 0) + val;
    }
    setScores(newScores);

    if (currentQ < questions.length - 1) {
      setFade(false);
      setTimeout(() => {
        setCurrentQ(currentQ + 1);
        setFade(true);
      }, 200);
    } else {
      const type = calculateType(newScores);
      setResult(type);
      setScreen("result");
    }
  };

  const handleShare = useCallback(async () => {
    if (!resultRef.current) return;
    try {
      const dataUrl = await toPng(resultRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      });

      if (navigator.share) {
        const blob = await (await fetch(dataUrl)).blob();
        const file = new File([blob], "spending-type.png", { type: "image/png" });
        await navigator.share({
          title: "내 소비 성향 테스트 결과",
          text: `나는 ${result?.emoji} ${result?.name}! 너도 해봐!`,
          files: [file],
        });
      } else {
        const link = document.createElement("a");
        link.download = "spending-type.png";
        link.href = dataUrl;
        link.click();
      }
    } catch {
      // user cancelled share
    }
  }, [result]);

  const handleRetry = () => {
    setScreen("intro");
    setScores({});
    setCurrentQ(0);
    setResult(null);
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center p-4">
      {screen === "intro" && <IntroScreen onStart={handleStart} />}
      {screen === "quiz" && (
        <QuizScreen
          question={questions[currentQ]}
          index={currentQ}
          total={questions.length}
          onAnswer={handleAnswer}
          fade={fade}
        />
      )}
      {screen === "result" && result && (
        <ResultScreen
          result={result}
          resultRef={resultRef}
          onShare={handleShare}
          onRetry={handleRetry}
        />
      )}
    </div>
  );
}

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="max-w-sm w-full text-center animate-fade-in">
      <div className="text-7xl mb-6">💸</div>
      <h1 className="text-2xl font-bold mb-2">소비 성향 테스트</h1>
      <p className="text-[var(--text-secondary)] mb-2 text-sm">
        12개 질문으로 알아보는 나의 소비 유형
      </p>
      <p className="text-[var(--text-secondary)] mb-8 text-xs">
        플렉서? 짠돌이? 가심비러? 🤔
      </p>
      <button
        onClick={onStart}
        className="w-full py-4 rounded-2xl text-white font-semibold text-lg
                   bg-[var(--toss-blue)] active:bg-[var(--toss-blue-dark)]
                   transition-colors"
      >
        시작하기
      </button>
      <p className="mt-4 text-xs text-[var(--text-secondary)]">
        소요시간 약 2분
      </p>
    </div>
  );
}

function QuizScreen({
  question,
  index,
  total,
  onAnswer,
  fade,
}: {
  question: (typeof questions)[0];
  index: number;
  total: number;
  onAnswer: (scores: Record<string, number>) => void;
  fade: boolean;
}) {
  const progress = ((index + 1) / total) * 100;

  return (
    <div className="max-w-sm w-full">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-[var(--text-secondary)] mb-2">
          <span>Q{index + 1}</span>
          <span>{index + 1}/{total}</span>
        </div>
        <div className="h-2 bg-[var(--border)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--toss-blue)] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div
        className={`transition-all duration-200 ${
          fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <h2 className="text-lg font-bold mb-6 leading-relaxed">
          {question.text}
        </h2>

        <div className="space-y-3">
          {question.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => onAnswer(opt.scores)}
              className="w-full text-left p-4 rounded-2xl bg-white border border-[var(--border)]
                         active:bg-blue-50 active:border-[var(--toss-blue)]
                         transition-colors text-sm leading-relaxed"
            >
              {opt.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResultScreen({
  result,
  resultRef,
  onShare,
  onRetry,
}: {
  result: SpendingType;
  resultRef: React.RefObject<HTMLDivElement | null>;
  onShare: () => void;
  onRetry: () => void;
}) {
  return (
    <div className="max-w-sm w-full animate-fade-in">
      {/* Shareable card */}
      <div
        ref={resultRef}
        className="rounded-3xl overflow-hidden shadow-xl mb-6"
        style={{
          background: `linear-gradient(135deg, ${result.color}22 0%, ${result.color}08 100%)`,
          border: `1px solid ${result.color}20`,
        }}
      >
        {/* Top section */}
        <div className="pt-8 pb-4 px-6 text-center">
          <div
            className="w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center text-4xl"
            style={{ background: `${result.color}18` }}
          >
            {result.emoji}
          </div>
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 tracking-wider"
            style={{ background: `${result.color}15`, color: result.color }}
          >
            {result.code}
          </div>
          <h2 className="text-2xl font-bold mb-1" style={{ color: result.color }}>
            {result.name}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">{result.title}</p>
        </div>

        {/* Description */}
        <div className="px-6 pb-4">
          <p className="text-sm text-[var(--text)] leading-relaxed text-center">
            {result.description}
          </p>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="px-6 pb-4 space-y-3">
          <div className="bg-white/80 rounded-2xl p-4">
            <div className="text-xs font-semibold text-green-600 mb-2">✅ 강점</div>
            <div className="flex flex-wrap gap-2">
              {result.strengths.map((s, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1.5 rounded-full bg-green-50 text-green-700 font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white/80 rounded-2xl p-4">
            <div className="text-xs font-semibold text-amber-600 mb-2">⚠️ 주의</div>
            <div className="flex flex-wrap gap-2">
              {result.weaknesses.map((w, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 font-medium"
                >
                  {w}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tip */}
        <div className="px-6 pb-4">
          <div
            className="p-4 rounded-2xl text-sm"
            style={{ background: `${result.color}10` }}
          >
            <span className="font-bold" style={{ color: result.color }}>
              💡 꿀팁
            </span>
            <p className="mt-1.5 text-[var(--text)] leading-relaxed">{result.tip}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 text-center">
          <div className="text-xs text-[var(--text-secondary)]">
            닮은 유명인: <span className="font-medium">{result.celebrity}</span>
          </div>
          <div
            className="mt-2 text-[10px] font-semibold tracking-wide"
            style={{ color: `${result.color}80` }}
          >
            소비 성향 테스트
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="space-y-3">
        <button
          onClick={onShare}
          className="w-full py-4 rounded-2xl text-white font-semibold transition-colors"
          style={{ background: result.color }}
        >
          결과 공유하기 📤
        </button>
        <button
          onClick={onRetry}
          className="w-full py-4 rounded-2xl font-semibold
                     bg-white border border-[var(--border)]
                     active:bg-gray-50 transition-colors"
        >
          다시 하기 🔄
        </button>
      </div>
    </div>
  );
}

export default App;
