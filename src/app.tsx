import { AnimatePresence, motion } from "framer-motion"
import { Play } from "lucide-react"
import { useState } from "react"
import { QuestionCard } from "./components/QuestionCard"
import { ResultScreen } from "./components/ResultScreen"
import { quizData } from "./data/quiz-data"
import { cn } from "./lib/utils"

type GameState = "home" | "quiz" | "result"

export function App() {
  const [gameState, setGameState] = useState<GameState>("home")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

  const startQuiz = () => {
    setGameState("quiz")
    setCurrentQuestionIndex(0)
    setScore(0)
    setSelectedAnswer(null)
    setIsCorrect(null)
  }

  const handleAnswer = (answer: string) => {
    const correct = answer === quizData[currentQuestionIndex].answer
    setSelectedAnswer(answer)
    setIsCorrect(correct)
    if (correct) setScore((s) => s + 1)

    setTimeout(() => {
      if (currentQuestionIndex < quizData.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1)
        setSelectedAnswer(null)
        setIsCorrect(null)
      } else {
        setGameState("result")
      }
    }, 3000)
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-4">
      {/* Decorative street elements */}
      <div className="absolute top-10 left-10 -z-10 h-32 w-32 animate-pulse rounded-full border-8 border-primary/20" />
      <div
        className="absolute right-10 bottom-10 -z-10 h-64 w-64 animate-bounce rounded-full border-8 border-secondary/10"
        style={{ animationDuration: "4s" }}
      />

      <AnimatePresence mode="wait">
        {gameState === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="z-10 text-center"
          >
            <div className="street-shadow mb-4 inline-block -rotate-2 transform bg-primary p-4">
              <h1 className="font-display text-4xl text-white uppercase tracking-tighter md:text-7xl">
                Todo Mundo Odeia
              </h1>
            </div>
            <div className="street-shadow mx-auto mb-12 block max-w-fit rotate-1 transform bg-secondary p-4">
              <h1 className="font-display text-5xl text-black uppercase italic tracking-widest md:text-8xl">
                O Quiz
              </h1>
            </div>

            <button
              type="button"
              onClick={startQuiz}
              className="group street-shadow relative flex items-center gap-4 bg-white px-12 py-6 font-display text-3xl text-black uppercase tracking-widest transition-all hover:bg-secondary active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              <Play className="h-8 w-8 fill-current transition-transform group-hover:scale-125" />
              Começar
            </button>
            <p className="mt-8 font-mono text-muted-foreground text-xs uppercase tracking-[0.5em]">
              Bed-Stuy, Brooklyn • 1982
            </p>
          </motion.div>
        )}

        {gameState === "quiz" && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex w-full flex-col items-center"
          >
            <div className="mb-6 flex w-full max-w-2xl items-end justify-between">
              <div className="font-display text-2xl text-secondary uppercase italic">
                Questão {currentQuestionIndex + 1}/{quizData.length}
              </div>
              <div className="flex gap-2">
                {quizData.map((q) => (
                  <div
                    key={q.id}
                    className={cn(
                      "h-3 w-3 border-2 border-border",
                      q.id - 1 < currentQuestionIndex
                        ? "bg-primary"
                        : q.id - 1 === currentQuestionIndex
                          ? "animate-pulse bg-secondary"
                          : "bg-muted",
                    )}
                  />
                ))}
              </div>
            </div>

            <QuestionCard
              question={quizData[currentQuestionIndex]}
              onAnswer={handleAnswer}
              selectedAnswer={selectedAnswer}
              isCorrect={isCorrect}
            />
          </motion.div>
        )}

        {gameState === "result" && (
          <ResultScreen
            key="result"
            score={score}
            total={quizData.length}
            onRestart={startQuiz}
          />
        )}
      </AnimatePresence>

      {/* Street Overlay Texture */}
      <div className="pointer-events-none fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] opacity-[0.03] mix-blend-overlay" />
    </main>
  )
}
