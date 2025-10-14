"use client"

import type React from "react"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { calcularSimulacao } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function SimulacaoPage() {
  const [idade, setIdade] = useState("")
  const [valorMensal, setValorMensal] = useState("")
  const [taxaJuros, setTaxaJuros] = useState("")
  const [resultado, setResultado] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleSimular = async (e: React.FormEvent) => {
    e.preventDefault()

    const token = localStorage.getItem("token")
    if (!token) return

    setLoading(true)

    try {
      const response = await calcularSimulacao(
        {
          idade: Number.parseInt(idade),
          valorMensal: Number.parseFloat(valorMensal),
          taxaJuros: Number.parseInt(taxaJuros),
          tipoSimulacao: "VGBL",
          genero: "MASCULINO",
        },
        token,
      )

      setResultado(response)
    } catch (error) {
      console.error("[v0] Error calculating simulation:", error)
      alert("Erro ao calcular simulação")
    } finally {
      setLoading(false)
    }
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
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Simulação de Aposentadoria</h1>

            <form onSubmit={handleSimular} className="space-y-6">
              <div>
                <label htmlFor="idade" className="block text-sm font-medium text-gray-700 mb-2">
                  Idade atual
                </label>
                <Input
                  id="idade"
                  type="number"
                  min="18"
                  max="100"
                  value={idade}
                  onChange={(e) => setIdade(e.target.value)}
                  placeholder="Ex: 30"
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label htmlFor="valorMensal" className="block text-sm font-medium text-gray-700 mb-2">
                  Valor mensal de contribuição (R$)
                </label>
                <Input
                  id="valorMensal"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={valorMensal}
                  onChange={(e) => setValorMensal(e.target.value)}
                  placeholder="Ex: 500,00"
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label htmlFor="taxaJuros" className="block text-sm font-medium text-gray-700 mb-2">
                  Taxa de juros anual (%)
                </label>
                <Input
                  id="taxaJuros"
                  type="number"
                  min="0"
                  max="100"
                  value={taxaJuros}
                  onChange={(e) => setTaxaJuros(e.target.value)}
                  placeholder="Ex: 6"
                  required
                  className="w-full"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#77c83c] hover:bg-[#6ab534] text-white py-6 text-lg"
              >
                {loading ? "Calculando..." : "Calcular Simulação"}
              </Button>
            </form>

            {resultado && (
              <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                <h3 className="font-bold text-lg text-gray-900 mb-4">Resultado da Simulação</h3>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <span className="font-medium">Valor total investido:</span> R${" "}
                    {resultado.valorInvestido?.toFixed(2).replace(".", ",")}
                  </p>
                  <p>
                    <span className="font-medium">Total com juros:</span> R${" "}
                    {resultado.TotalInvestidoJuros?.toFixed(2).replace(".", ",")}
                  </p>
                  <p>
                    <span className="font-medium">Valor a receber mensalmente:</span> R${" "}
                    {resultado.valorRecebendo?.toFixed(2).replace(".", ",")}
                  </p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  )
}
