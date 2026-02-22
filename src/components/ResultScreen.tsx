import { motion } from "framer-motion"

interface ResultScreenProps {
  score: number
  total: number
  onRestart: () => void
}

export function ResultScreen({ score, total, onRestart }: ResultScreenProps) {
  const percentage = (score / total) * 100

  let message = "Você precisa de dois empregos!"
  if (percentage >= 80) message = "A Rochelle estaria orgulhosa!"
  else if (percentage >= 50) message = "Pelo menos você não é o Chris!"

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="street-shadow brick-texture relative w-full max-w-lg border-8 border-primary bg-card p-8 text-center"
    >
      <div className="absolute top-0 left-0 -z-10 h-full w-full bg-black/40" />

      <h1 className="mb-2 text-5xl text-primary">Fim de Jogo</h1>
      <p className="mb-8 font-display text-2xl text-secondary uppercase tracking-widest">
        Estatísticas do Bed-Stuy
      </p>

      <div className="mb-8 flex items-center justify-center gap-4">
        <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border-8 border-secondary bg-background">
          <span className="font-display text-4xl">{score}</span>
          <span className="text-xs uppercase tracking-tighter opacity-50">
            Acertos
          </span>
        </div>
      </div>

      <p className="mb-8 px-4 font-body text-xl italic leading-relaxed">
        "{message}"
      </p>

      <button
        type="button"
        onClick={onRestart}
        className="street-shadow w-full border-2 border-black bg-primary py-4 font-display text-2xl text-primary-foreground uppercase tracking-widest transition-colors hover:bg-primary/90"
      >
        Tentar Novamente
      </button>

      <div className="mt-6 flex justify-center gap-2">
        <div className="h-4 w-4 bg-secondary" />
        <div className="h-4 w-4 bg-primary" />
        <div className="h-4 w-4 bg-secondary" />
      </div>
    </motion.div>
  )
}
