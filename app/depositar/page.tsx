"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { getDadosCliente, depositar } from "@/lib/api"
import type { Cliente } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function DepositarPage() {
  const router = useRouter()
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [valor, setValor] = useState("")
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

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
        console.error("[v0] Error fetching client data:", error)
        router.push("/login")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [router])

  const handleDepositar = async (e: React.FormEvent) => {
    e.preventDefault()

    const token = localStorage.getItem("token")
    if (!token || !cliente?.aposentadoria) return

    setSubmitting(true)

    try {
      await depositar(
        {
          valor: Number.parseFloat(valor),
          id_aposentadoria: cliente.aposentadoria.idAposentadoria,
        },
        token,
      )

      alert("Depósito realizado com sucesso!")
      router.push("/")
    } catch (error) {
      console.error("[v0] Error making deposit:", error)
      alert("Erro ao realizar depósito. Verifique o console para mais detalhes.")
    } finally {
      setSubmitting(false)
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
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Realizar Depósito</h1>

            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-700">
                <span className="font-medium">Plano:</span>{" "}
                {cliente.aposentadoria?.tipoAposentadoria || "VGBL Progressivo"}
              </p>
              <p className="text-sm text-gray-700 mt-1">
                <span className="font-medium">Saldo atual:</span> R${" "}
                {cliente.aposentadoria?.Saldo?.toFixed(2).replace(".", ",") || "0,00"}
              </p>
            </div>

            <form onSubmit={handleDepositar} className="space-y-6">
              <div>
                <label htmlFor="valor" className="block text-sm font-medium text-gray-700 mb-2">
                  Valor do depósito (R$)
                </label>
                <Input
                  id="valor"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={valor}
                  onChange={(e) => setValor(e.target.value)}
                  placeholder="0,00"
                  required
                  className="w-full text-lg"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting || !valor}
                className="w-full bg-[#266bff] hover:bg-[#2661e0] text-white py-6 text-lg"
              >
                {submitting ? "Processando..." : "Confirmar Depósito"}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Informações importantes:</h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>O depósito será processado imediatamente</li>
                <li>O tipo (mensal/aporte) é definido automaticamente pelo sistema</li>
                <li>Você pode acompanhar seu histórico na página inicial</li>
                <li>Valor mínimo: R$ 0,01</li>
              </ul>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
