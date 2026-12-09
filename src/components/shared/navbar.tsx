'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Home, Menu, Phone, Text, X } from 'lucide-react'
import { useState } from 'react'
import { Tema } from './tema'
import { KShopLogo } from '@/components/brand/kshop-logo'

export const navItems = [
  { name: 'Início', path: '/', icon: <Home className='text-primary w-5 h-5 mx-2' /> },
  // { name: 'Serviços', path: '/service' },
  { name: 'Sobre Nós', path: '/about#about', icon: <Text className='text-primary w-5 h-5 mx-2' /> },
  { name: 'Contato', path: '/about#contato', icon: <Phone className='text-primary w-5 h-5 mx-2' /> },
]
interface IHeaderProps {
  onHero?: boolean
}
export const Header: React.FC<IHeaderProps> = ({ onHero }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className={`sticky top-0 z-50 ${onHero ? 'bg-transparent text-white' : 'bg-background border-b'}`}>
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/" className="flex items-center gap-2" aria-label="KShop — início">
            <KShopLogo />
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8">
          {navItems.map((item, index) => (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={item.path}
                className={`${onHero ? 'text-white' : 'text-muted-foreground'} hover:text-primary transition-colors font-medium`}
              >
                {item.name}
              </Link>
            </motion.div>
          ))}

          <Tema />
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden p-2 ${onHero ? 'text-white' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-16 left-0 right-0 bg-background/90 shadow-lg py-4 px-6 rounded-4xl my-4"
          >
            <div className="flex flex-col items-start gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="flex items-center text-muted-foreground hover:text-primary transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  <span>{item.icon}</span>
                  <span className="">{item.name}</span>
                </Link>
              ))}

              <Tema isMobile />
            </div>
          </motion.div>
        )}
      </div>
    </header>
  )
}