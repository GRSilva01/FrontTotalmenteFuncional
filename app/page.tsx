"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { getDadosCliente } from "@/lib/api"
import type { Cliente } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function HomePage() {
  const router = useRouter()
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [loading, setLoading] = useState(true)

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
        console.error("[v0] Error fetching data:", error)
        router.push("/login")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [router])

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

  const depositos = cliente.aposentadoria?.depositos || []

  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()

  const depositoAtualMes = depositos.find((dep) => {
    const depDate = new Date(dep.dataDeposito)
    return depDate.getMonth() === currentMonth && depDate.getFullYear() === currentYear
  })

  const statusDeposito = depositoAtualMes ? "REALIZADO" : "NAO REALIZADO"
  const currentMonthName = new Date().toLocaleDateString("pt-BR", { month: "long" })

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="ml-64 flex-1 p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Olá, {cliente.nome.split(" ")[0]}</h1>
            <p className="text-gray-600">Seu plano: {cliente.aposentadoria?.tipoAposentadoria || "VGBL Progressivo"}</p>
          </div>

          {/* Saldo Total */}
          <Card className="p-6 bg-white">
            <h2 className="text-lg font-medium text-gray-700 mb-2">Saldo total:</h2>
            <p className="text-4xl font-bold text-gray-900">
              R$ {cliente.aposentadoria?.Saldo?.toFixed(2).replace(".", ",") || "0,00"}
            </p>
          </Card>

          {/* Depósito Atual */}
          <Card className="p-6 bg-white">
            <h2 className="text-lg font-medium text-gray-700 mb-2">
              Depósito atual: {currentMonthName.charAt(0).toUpperCase() + currentMonthName.slice(1)}
            </h2>
            <p className="mb-4">
              status:{" "}
              <span className={statusDeposito === "REALIZADO" ? "text-[#77c83c] font-bold" : "text-red-600 font-bold"}>
                {statusDeposito}
              </span>
            </p>
            <Link href="/depositar">
              <Button className="w-full bg-[#266bff] hover:bg-[#2661e0] text-white">depositar</Button>
            </Link>
          </Card>

          {/* Histórico de Depósitos */}
          <Card className="p-6 bg-white">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Histórico de depositos</h2>
            <div className="space-y-2">
              {depositos.length > 0 ? (
                depositos
                  .sort((a, b) => new Date(b.dataDeposito).getTime() - new Date(a.dataDeposito).getTime())
                  .map((deposito) => {
                    const date = new Date(deposito.dataDeposito)
                    const monthName = date.toLocaleDateString("pt-BR", { month: "long" })
                    const year = date.getFullYear()
                    const tipoLabel = deposito.tipo.toLowerCase() === "mensal" ? "Mensal" : "Aporte"

                    return (
                      <div
                        key={deposito.idDeposito}
                        className="flex justify-between items-center py-2 border-b border-gray-100"
                      >
                        <div>
                          <p className="text-gray-900 font-medium">
                            {monthName.charAt(0).toUpperCase() + monthName.slice(1)} {year}
                          </p>
                          <p className="text-sm text-gray-500">{tipoLabel}</p>
                        </div>
                        <p className="text-gray-900 font-semibold">R${deposito.valor.toFixed(2).replace(".", ",")}</p>
                      </div>
                    )
                  })
              ) : (
                <p className="text-gray-500">Nenhum depósito realizado ainda</p>
              )}
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
