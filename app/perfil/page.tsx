"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { getDadosCliente, atualizarDados } from "@/lib/api"
import type { Cliente } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft, User } from "lucide-react"
import Link from "next/link"

export default function PerfilPage() {
  const router = useRouter()
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [loading, setLoading] = useState(true)
  const [editingSenha, setEditingSenha] = useState(false)
  const [novaSenha, setNovaSenha] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userId = localStorage.getItem("userId")

    if (!token || !userId) {
      router.push("/login")
      return
    }

    async function fetchData() {
      try {
        const clienteData = await getDadosCliente(Number(userId), token!)
        setCliente(clienteData)
      } catch (error) {
        console.error("[v0] Error fetching profile:", error)
        router.push("/login")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [router])

  const handleUpdateSenha = async () => {
    const token = localStorage.getItem("token")
    const userId = localStorage.getItem("userId")

    if (!token || !userId || !novaSenha) return

    try {
      await atualizarDados(Number(userId), "senha", novaSenha, token)
      setEditingSenha(false)
      setNovaSenha("")
      alert("Senha atualizada com sucesso!")
    } catch (error) {
      console.error("[v0] Error updating password:", error)
      alert("Erro ao atualizar senha")
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Carregando...</div>
      </div>
    )
  }

  if (!cliente) {
    return null
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="ml-64 flex-1 p-8">
        <div className="max-w-2xl mx-auto">
          <Link href="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
          </Link>

          <Card className="p-8 bg-white">
            {/* Avatar */}
            <div className="flex justify-center mb-8">
              <div className="w-32 h-32 rounded-full bg-gray-300 flex items-center justify-center">
                <User className="w-16 h-16 text-gray-500" />
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">nome:</label>
                <div className="px-4 py-3 bg-gray-100 rounded-lg text-gray-900">{cliente.nome}</div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">CPF:</label>
                <div className="px-4 py-3 bg-gray-100 rounded-lg text-gray-900">{cliente.cpf}</div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email:</label>
                <div className="px-4 py-3 bg-gray-100 rounded-lg text-gray-900">{cliente.email}</div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Senha:</label>
                {editingSenha ? (
                  <div className="space-y-2">
                    <Input
                      type="password"
                      value={novaSenha}
                      onChange={(e) => setNovaSenha(e.target.value)}
                      placeholder="Nova senha"
                      className="w-full"
                    />
                    <div className="flex gap-2">
                      <Button onClick={handleUpdateSenha} className="bg-[#77c83c] hover:bg-[#6ab534] text-white">
                        Salvar
                      </Button>
                      <Button
                        onClick={() => {
                          setEditingSenha(false)
                          setNovaSenha("")
                        }}
                        variant="outline"
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between px-4 py-3 bg-gray-100 rounded-lg">
                    <span className="text-gray-900">••••••••••••</span>
                    <Button onClick={() => setEditingSenha(true)} variant="link" className="text-[#266bff]">
                      Editar
                    </Button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gênero:</label>
                <div className="px-4 py-3 bg-gray-100 rounded-lg text-gray-900 inline-block">
                  {cliente.genero === "MASCULINO" ? "Masculino" : cliente.genero === "FEMININO" ? "Feminino" : "Outro"}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
