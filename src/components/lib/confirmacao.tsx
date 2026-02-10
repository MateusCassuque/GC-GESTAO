'use client'

import { useProfileStore, useUserStore } from '@/store';
import { CheckCircle, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface IConfirmaProps {
  perfil?: boolean
  skills?: boolean
  image?: boolean
}
export default function Confirmacao({ perfil, skills, image }: IConfirmaProps) {
  const { createProfile, profile, loading } = useProfileStore()
  const route = useRouter()
  const { authenticateUser, currentUser } = useUserStore()

  const savePerfil = async () => {
    const perfilId = await createProfile(profile)
    if (perfilId)
      await authenticateUser()

    currentUser?.role == 'FREELANCER' ? route.push('/settings/skills') : route.push('/perfil')
  }

  return (
    <>
      {loading ? <div className="flex items-center justify-center w-full h-screen">
        <Loader2 className="w-32 h-32 text-primary animate-spin" />
      </div> : (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="mb-6"
          >
            <CheckCircle size={64} className="text-primary" />
          </motion.div>
          <h1 className="text-3xl font-bold mb-2">
            {perfil ? '🎉 Registro confirmado!' : '🎉 Cadastro confirmado!'}
          </h1>
          <p className="text-muted-foreground mb-6">
            {perfil ?
              `Obrigado por Configurar devidamente o teu perfil. 
          clica em continuar para salvar e seguir ${profile.nome} ${profile.apelido} 🚀`
              :
              'Obrigado por se juntar ao Freela AO. Em breve você receberá novidades por e-mail. 🚀'}
          </p>

          {perfil ? (
            <Link
              href="#"
              className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-white rounded-xl hover:scale-105 transition"
              onClick={(e) => {
                e.preventDefault()
                savePerfil()
              }}
            >
              Continuar
            </Link>
          ) : (
            <Link
              href="#"
              className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-white rounded-xl hover:scale-105 transition"
              onClick={(e)=>{
                e.preventDefault()
                route.replace('/entrar')
              }}
            >
              Entrar na Conta
            </Link>
          )}
        </div>
      )}

    </>
  );
}
