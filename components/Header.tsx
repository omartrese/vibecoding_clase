'use client'

import Link from 'next/link'
import { createClient } from '@/utils/supabase/client'
import { useEffect, useState } from 'react'
import { User } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'

export default function Header() {
  const [user, setUser] = useState<User | null>(null)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.refresh()
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-deep/80 backdrop-blur-md border-b border-slate-900 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-white tracking-tighter">
          THE <span className="text-brand-glow text-xl">CUBE</span>
        </Link>
        
        <div className="flex items-center gap-6">
          {user ? (
            <>
              <span className="text-slate-300 text-sm hidden md:block">
                {user.email}
              </span>
              <button
                onClick={handleLogout}
                className="text-sm font-medium text-white bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-full transition-colors"
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Iniciar sesión
              </Link>
              <Link
                href="/register"
                className="text-sm font-medium text-white bg-brand-blue hover:bg-brand-blue/90 px-4 py-2 rounded-full transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)]"
              >
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
