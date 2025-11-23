"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, CheckCircle2, Circle, Lightbulb, XCircle } from "lucide-react";
import type { QuizQuestion } from "@/data/course";

interface QuizEngineProps {
  title: string;
  questions: QuizQuestion[];
}

export function QuizEngine({ title, questions }: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1));
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isAnswered = answers[currentIndex] !== -1;
  const score = answers.filter((value, index) => value === questions[index].answer).length;

  const handleSelect = (optionIndex: number) => {
    setAnswers((prev) => {
      const updated = [...prev];
      updated[currentIndex] = optionIndex;
      return updated;
    });
  };

  const goNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((index) => index + 1);
    } else {
      setShowSummary(true);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((index) => index - 1);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-800/60 bg-slate-950/80 p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl font-semibold text-slate-50">{title}</h3>
        <span className="rounded-full bg-primary-500/20 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-primary-100">
          {currentIndex + 1}/{questions.length}
        </span>
      </div>
      <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />
      <div className="mt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <p className="text-lg font-medium text-slate-100">{currentQuestion.prompt}</p>
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const isCorrect = currentQuestion.answer === index;
                const isSelected = answers[currentIndex] === index;
                const showResult = isAnswered && isSelected;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleSelect(index)}
                    className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                      isSelected
                        ? "border-primary-400 bg-primary-500/20 text-primary-100"
                        : "border-slate-800/60 bg-slate-900/50 text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-current/20">
                      {showResult ? (
                        isCorrect ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />
                      ) : isSelected ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </span>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-2xl border px-4 py-3 text-sm ${
                  answers[currentIndex] === currentQuestion.answer
                    ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-100"
                    : "border-rose-400/40 bg-rose-500/10 text-rose-100"
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  <Lightbulb className="h-4 w-4" />
                  Insight
                </div>
                <p className="mt-2 text-slate-100/90">{currentQuestion.explanation}</p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex items-center justify-between text-sm text-slate-200">
        <button
          type="button"
          onClick={goPrev}
          disabled={currentIndex === 0}
          className="rounded-full border border-slate-800/70 px-4 py-2 font-semibold uppercase tracking-wide text-slate-300 disabled:cursor-not-allowed disabled:border-slate-800 disabled:text-slate-600"
        >
          Prev
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={!isAnswered}
          className="rounded-full border border-primary-500/50 bg-primary-500/20 px-4 py-2 font-semibold uppercase tracking-wide text-primary-50 disabled:cursor-not-allowed disabled:border-slate-800 disabled:bg-transparent disabled:text-slate-600"
        >
          {currentIndex === questions.length - 1 ? "Finish" : "Next"}
        </button>
      </div>
      {showSummary && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-2xl border border-primary-500/40 bg-primary-500/10 p-4 text-sm text-primary-50"
        >
          <div className="flex items-center gap-3 text-lg font-semibold text-primary-100">
            <CheckCircle className="h-5 w-5" />
            Quiz complete!
          </div>
          <p className="mt-2">You scored {score} out of {questions.length}. Revisit questions to reinforce any fuzzy areas.</p>
        </motion.div>
      )}
    </div>
  );
}
