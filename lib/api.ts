const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

export async function login(email: string, senha: string) {
  const response = await fetch(`${API_BASE_URL}/previdencia/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha }),
  })

  if (!response.ok) throw new Error("Login failed")
  return response.json()
}

export async function getDadosCliente(id: number, token: string) {
  const response = await fetch(`${API_BASE_URL}/previdencia/dados/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Failed to fetch client data")
  return response.json()
}

export async function depositar(request: { valor: number; id_aposentadoria: number }, token: string) {
  console.log("[v0] Making deposit request:", request)

  const response = await fetch(`${API_BASE_URL}/depositos/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  })

  if (!response.ok) {
    const errorText = await response.text()
    console.error("[v0] Deposit failed:", response.status, errorText)
    throw new Error(`Deposit failed: ${response.status}`)
  }

  return response.json()
}

export async function listarDepositos(id: number, token: string) {
  const response = await fetch(`${API_BASE_URL}/depositos/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) throw new Error("Failed to fetch deposits")
  return response.json()
}

export async function calcularSimulacao(request: any, token: string) {
  const response = await fetch(`${API_BASE_URL}/simulacao/calculo`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  })

  if (!response.ok) throw new Error("Simulation failed")
  return response.json()
}

export async function atualizarDados(id: number, dado: string, mudanca: string, token: string) {
  const response = await fetch(`${API_BASE_URL}/previdencia/atualizar/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ dado, mudanca }),
  })

  if (!response.ok) throw new Error("Update failed")
}
