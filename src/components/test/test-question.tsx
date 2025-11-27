import { BrandButton } from "@/components/ui/brand-button";
import { BrandCard } from "@/components/ui/brand-card";
import { useTest } from "@/context/TestContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

type TestQuestionProps = {
  questionKey: string;
  question: string;
  options: string[];
  nextPath: string;
};

export const TestQuestion = ({
  questionKey,
  question,
  options,
  nextPath,
}: TestQuestionProps) => {
  const { answers, setAnswer } = useTest();
  const [selected, setSelected] = useState<string>(answers[questionKey] ?? "");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setAnswer(questionKey, selected);
    navigate(nextPath);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-12 text-white">
      <div className="max-w-2xl w-full space-y-8 text-center">
        <p className="text-xs tracking-[0.5em] text-gold uppercase">
          Compatibility Test
        </p>
        <h2 className="text-3xl font-serif">{question}</h2>
        <BrandCard>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4">
              {options.map((option) => {
                const active = selected === option;
                return (
                  <label
                    key={option}
                    className={`cursor-pointer rounded-2xl border px-4 py-4 text-left transition ${
                      active
                        ? "border-gold bg-gold/10"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="answer"
                      value={option}
                      className="hidden"
                      checked={active}
                      onChange={() => setSelected(option)}
                    />
                    <span className="text-lg">{option}</span>
                  </label>
                );
              })}
            </div>
            <BrandButton type="submit" isFullWidth disabled={!selected}>
              Next
            </BrandButton>
          </form>
        </BrandCard>
      </div>
    </div>
  );
};

