'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import Link from 'next/link'
import { useEffect, useState } from 'react'


interface IThemeProps {
  isMobile?: boolean
}


export const Tema: React.FC<IThemeProps> = ({ isMobile }) => {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted ? resolvedTheme === 'dark' : true

  return (
    <Link
      href={'/#'}
      onClick={(e) => {
        e.preventDefault()
        setTheme(isDark ? 'light' : 'dark')
      }}
      className="text-muted-foreground hover:text-primary transition-colors"
    >
      {isDark ? (
        <span className='flex'>
          <Sun className="w-6 h-6 mr-2 text-primary" />
          {isMobile && ('Tema Claro')}
        </span>
      ) : (
        <span className='flex'>
          <Moon className="w-6 h-6 mr-2 text-primary" />
          {isMobile && ('Tema Escuro')}
        </span>
      )}
    </Link>
  )
}
