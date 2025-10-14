export interface Cliente {
  id: number
  cpf: string
  nome: string
  genero: "MASCULINO" | "FEMININO" | "OUTRO"
  role: string
  email: string
  senha: string
  aposentadoria?: Aposentadoria
}

export interface Aposentadoria {
  idAposentadoria: number
  tipoAposentadoria: string
  valor_mensal: number
  Saldo: number
  valor_deposito: number
  data_contratada: string
  data_aposentar: string
  data_inicio: string
  depositos?: Deposito[]
}

export interface Deposito {
  idDeposito: number
  tipo: string
  valor: number
  dataDeposito: string
}

export interface Simulacao {
  idSimulacao: number
  idade: number
  taxaJuros: number
  tipoSimulacao: string
  genero: string
  valorMensal: number
  valorRecebendo: number
  dataAposentar: string
  tempoRecebimento: string
  TotalInvestidoJuros: number
  valorInvestido: number
}
