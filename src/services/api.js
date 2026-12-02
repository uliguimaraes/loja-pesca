const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

async function chamar(caminho, opcoes = {}) {
  const resposta = await fetch(`${API_URL}${caminho}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opcoes,
  })

  if (!resposta.ok) {
    const erro = new Error(`Erro ${resposta.status} ao acessar a API`)
    erro.status = resposta.status
    throw erro
  }

  return resposta
}

export async function request(caminho, opcoes = {}) {
  const resposta = await chamar(caminho, opcoes)
  return resposta.json()
}

// Para listas paginadas: devolve os itens e o total geral
export async function requestComTotal(caminho, opcoes = {}) {
  const resposta = await chamar(caminho, opcoes)
  const total = Number(resposta.headers.get('X-Total-Count')) || 0
  return { itens: await resposta.json(), total }
}