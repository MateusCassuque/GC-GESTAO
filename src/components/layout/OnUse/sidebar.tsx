"use client"
import { motion } from "framer-motion"
// import { LayoutDashboard, Briefcase, MessageSquare, Settings, User, FolderOpenDot, Store, BriefcaseBusiness } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { sidebarItems } from "@/lib/constantes"
import { useEffect, useState, useTransition } from "react"
import { Progress } from "../../ui/progress"
import Image from "next/image"
import { useStore } from "@/store"
import { getTenant } from "@/lib/getHost"



export function Sidebar({ role, }: { role: string }) {
  const pathname = usePathname()
  const [padding, StartTransition] = useTransition()
  const [count, setCount] = useState(0)
  const { currentStore, tenant, setTenant } = useStore()

  const handleCount = (value: number) => {
    setInterval(() => {
      if (!padding) {
        setCount(count => count - count)
        return clearInterval(undefined)
      }
      setCount(count => count + value)
    }, 500)
  }

  useEffect(() => {
    setTenant()
  }, [setTenant])

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="hidden md:flex flex-col p-4"
    >
      <div className="px-4 flex flex-col items-center justify-center border-b mb-1">
        <Image
          alt={"Logotipo do GC ou da Loja"}
          src={tenant === 'store' || tenant === 'local' ? '/images/tudoAqui.png' : currentStore?.logo ? currentStore.logo : '/placeholder.png'}
          width={350}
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
              "flex items-center text-sm gap-3 rounded-lg px-4 py-2  transition-all hover:bg-primary hover:text-white",
              pathname === item.href ? "bg-blue-100 text-primary" : ""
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