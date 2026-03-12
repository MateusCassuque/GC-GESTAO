"use client"
import { motion } from "framer-motion"
// import { LayoutDashboard, Briefcase, MessageSquare, Settings, User, FolderOpenDot, Store, BriefcaseBusiness } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { sidebarItems } from "@/lib/constantes"
import { useState, useTransition } from "react"
import { Progress } from "../../ui/progress"
import Image from "next/image"
import { useStore } from "@/store"



export function Sidebar({ role, }: { role: string }) {
  const pathname = usePathname()
  const [padding, StartTransition] = useTransition()
  const [count, setCount] = useState(0)
  const { currentStore } = useStore()

  const handleCount = (value: number) => {
    setInterval(() => {
      if (!padding) {
        setCount(count => count - count)
        return clearInterval(undefined)
      }
      setCount(count => count + value)
    }, 500)
  }

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="hidden md:flex flex-col sm:w-[20%] lg:w-[15%]  p-4"
    >
      <div className="px-4 flex flex-col items-center justify-center border-b mb-1">
        <Image
          alt={"Logotipo do GC ou da Loja"}
          src={currentStore?.logo ? currentStore.logo : '/placeholder.png'}
          width={200}
          height={200}
          className={``}
        />
        {/* <h1 className="text-2xl font-bold text-primary">GC-Gestão</h1> */}
      </div>

      <nav className="space-y-2 mb-10">
        {(sidebarItems[role as keyof typeof sidebarItems] || []).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => StartTransition(() => {
              handleCount(50)
            })}
            className={cn(
              "flex items-center  gap-3 rounded-lg px-4 py-2 transition-all hover:bg-gray-100",
              pathname === item.href ? "bg-blue-100 text-primary" : "text-gray-600"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      {padding ? <Progress value={count} /> : undefined}
    </motion.div>
  )
}