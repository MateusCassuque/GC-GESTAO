'use client'
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"


export const BackButton: React.FC = () => {
  const route = useRouter()

  return (
    <div className="fixed z-50 top-4 left-4">
      <Button variant={'outline'}
        onClick={e => {
          e.preventDefault()
          route.back()
        }} > <ArrowLeft /> </Button>
    </div >
  )
}