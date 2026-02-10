'use client'
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useUserStore } from "@/store"
import { signOut } from "next-auth/react"
import Link from "next/link"
import { ArrowLeft, LogIn, LogOut, PowerCircleIcon, Settings2, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useState } from "react"
import { Tema } from "../shared"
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