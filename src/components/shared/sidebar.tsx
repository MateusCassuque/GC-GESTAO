"use client"
import { motion } from "framer-motion"
// import { LayoutDashboard, Briefcase, MessageSquare, Settings, User, FolderOpenDot, Store, BriefcaseBusiness } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { sidebarItems } from "@/lib/constantes"
import { useState, useTransition } from "react"
import { Progress } from "../ui/progress"



export function Sidebar({ role, }: { role: string }) {
  const pathname = usePathname()
  const [padding, StartTransition] = useTransition()
  const [count, setCount] = useState(0)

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
      className="hidden md:flex flex-col w-64 p-4"
    >
      <div className="mb-8 mt-4 px-4">
        <h1 className="text-2xl font-bold text-orange-500">FreelaAO</h1>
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
              "flex items-center gap-3 rounded-lg px-4 py-3 transition-all hover:bg-gray-100",
              pathname === item.href ? "bg-orange-50 text-orange-600" : "text-gray-600"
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