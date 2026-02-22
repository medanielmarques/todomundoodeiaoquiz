import { motion } from "framer-motion"
import type { Question } from "../data/quiz-data"
import { cn } from "../lib/utils"

interface QuestionCardProps {
  question: Question
  onAnswer: (answer: string) => void
  selectedAnswer: string | null
  isCorrect: boolean | null
}

export function QuestionCard({
  question,
  onAnswer,
  selectedAnswer,
  isCorrect,
}: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="street-shadow relative w-full max-w-2xl overflow-hidden rounded-none border-4 border-primary bg-card p-6"
    >
      <div className="absolute top-0 left-0 h-2 w-full bg-secondary/50" />

      <div className="relative mb-6 flex aspect-video items-center justify-center border-2 border-border bg-muted">
        {question.image ? (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <div className="flex h-12 w-12 items-center justify-center border-2 border-muted-foreground font-display text-2xl">
              ?
            </div>
            <span className="font-mono text-sm opacity-50">
              {question.image}
            </span>
          </div>
        ) : null}
        <div className="absolute right-2 bottom-2 bg-primary px-2 py-1 font-display text-primary-foreground text-xs uppercase">
          Bed-Stuy, BK
        </div>
      </div>

      <h2 className="mb-8 text-2xl leading-tight md:text-3xl">
        {question.question}
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {question.options.map((option) => {
          const isSelected = selectedAnswer === option
          const isWinner = isCorrect && isSelected
          const isLoser = isCorrect === false && isSelected

          return (
            <button
              type="button"
              key={option}
              onClick={() => !selectedAnswer && onAnswer(option)}
              disabled={!!selectedAnswer}
              className={cn(
                "border-2 p-4 text-left font-display text-lg uppercase tracking-wider transition-all",
                "shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:-translate-y-1 hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] active:translate-x-0 active:translate-y-0",
                isSelected
                  ? "border-secondary bg-secondary text-secondary-foreground"
                  : "border-border bg-muted hover:border-primary",
                isWinner && "border-green-800 bg-green-600 text-white",
                isLoser && "border-red-900 bg-destructive text-white",
                !selectedAnswer && "cursor-pointer",
              )}
            >
              <span className="mr-3 opacity-50">#</span>
              {option}
            </button>
          )
        })}
      </div>

      {selectedAnswer && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className={cn(
            "mt-8 border-2 p-4 font-body text-sm italic",
            isCorrect
              ? "border-green-600/50 bg-green-950/20"
              : "border-destructive/50 bg-destructive/10",
          )}
        >
          <p className="mb-2 font-display text-xs uppercase not-italic tracking-widest opacity-70">
            {isCorrect ? "Boa, garoto!" : "O Chris odeia isso!"}
          </p>
          {question.curiosity}
        </motion.div>
      )}
    </motion.div>
  )
}
