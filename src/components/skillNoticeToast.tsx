import { toast } from 'sonner'
import { Lightbulb } from 'lucide-react'

export function notifySkillPrompt(userName: string, onCTAClick: () => void) {
  const sound = new Audio('/sounds/notify.wav')
  // sound.volume = 0.3
  sound.play()

  toast.custom((t) => (
    <div className="bg-background text-foreground rounded-lg shadow-lg p-4 flex items-start gap-3 border-l-4 border-primary">
      <Lightbulb className="text-primary w-5 h-5 mt-1" />
      <div>
        <strong className="text-primary">Ei, {userName}!</strong>
        <p className="text-muted-foreground text-sm mt-1">
          Para aumentar suas chances de conseguir jobs, registre suas skills agora mesmo.
        </p>
        <button
          onClick={() => {
            onCTAClick()
            toast.dismiss(t)
          }}
          className="text-sm mt-2 underline text-primary"
        >
          Adicionar Skills
        </button>
      </div>
    </div>
  ), { duration: 7000 })
}
