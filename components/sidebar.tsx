"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Home, User, DollarSign, Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("userId")
    router.push("/login")
  }

  const menuItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/perfil", label: "Perfil", icon: User },
    { href: "/depositar", label: "depositar", icon: DollarSign },
    { href: "/simulacao", label: "simulação", icon: Calculator },
  ]

  return (
    <div className="w-64 h-screen bg-[#266bff] text-white flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center justify-between border-b border-white/20">
        <h1 className="text-xl font-bold">PrevidenciAgi</h1>
        <Button onClick={handleLogout} variant="ghost" size="sm" className="text-white hover:bg-white/10 text-sm">
          Sair
        </Button>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive ? "bg-white text-[#266bff] font-medium" : "text-white hover:bg-white/10"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
