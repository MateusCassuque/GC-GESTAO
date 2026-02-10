'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import { Lightbulb, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

type SkillNoticeProps = {
  shouldShow: boolean
  userName: string
  onCTAClick: () => void
  description: string
  textButton?: string
}

export const NoticationWithTime: React.FC<SkillNoticeProps> = ({ shouldShow, userName, onCTAClick, description, textButton }) => {
  const [visible, setVisible] = useState(shouldShow)
  const [animateCTA, setAnimateCTA] = useState(false)

  useEffect(() => {
    if (shouldShow) {
      const sound = new Audio('/sounds/notify.wav')
      // sound.volume = 0.3
      sound.play()

      const timer = setTimeout(() => setVisible(false), 12000)
      const ctaTimer = setTimeout(() => setAnimateCTA(true), 4000)

      return () => {
        clearTimeout(timer)
        clearTimeout(ctaTimer)
      }
    }
  }, [shouldShow])

  if (!visible) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="my-6 relative w-full"
        >
          <Alert className="border-l-4 border-primary bg-gradient-to-r from-muted to-background text-primary shadow-md pr-14">
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: [0, -10, 10, -5, 5, 0] }}
              transition={{ duration: 0.8, ease: 'easeInOut', repeat: 3 }}
            >
              <Lightbulb className="h-5 w-5 text-primary mt-1" />
            </motion.div>
            <div>
              <AlertTitle className="font-semibold">Ei, {userName}!</AlertTitle>
              <AlertDescription className="text-sm text-muted-foreground mt-1">
                <p className="w-fit">
                  {description}
                </p>
              </AlertDescription>
              {textButton && (
                <motion.div
                  animate={animateCTA ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 0.6, repeat: 2 }}
                  className="mt-3 inline-block"
                >
                  <Button size="sm" onClick={onCTAClick}>
                    {textButton}
                  </Button>
                </motion.div>
              )}
            </div>

            <X
              onClick={() => setVisible(false)}
              className="h-4 w-4 text-muted-foreground absolute top-3 right-3 cursor-pointer"
            />

            {/* Progress bar */}
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: 0 }}
              transition={{ duration: 7, ease: 'linear' }}
              className="absolute bottom-0 left-0 h-1 bg-primary rounded-br-sm"
            />
          </Alert>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
