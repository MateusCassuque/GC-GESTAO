'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import Link from 'next/link'


interface IThemeProps {
  isMobile?: boolean
}


export const Tema: React.FC<IThemeProps> = ({ isMobile }) => {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return (
    <Link
      href={'/#'}
      onClick={(e) => {
        e.preventDefault()
        toggleTheme()
      }}
      className="text-muted-foreground hover:text-primary transition-colors"
    >
      {theme === 'light' ? (
        <span className='flex'>
          <Moon className="w-6 h-6 mr-2 text-primary" />
          {isMobile && ('Tema Escuro')}
        </span>
      ) : (
        <span className='flex'>
          <Sun className="w-6 h-6 mr-2 text-primary" />
          {isMobile && ('Tema Claro')}
        </span>
      )}
    </Link>
  )
}