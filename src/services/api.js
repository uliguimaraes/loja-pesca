const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export async function request(caminho, opcoes = {}) {
  const resposta = await fetch(`${API_URL}${caminho}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opcoes,
  })

  if (!resposta.ok) {
    const erro = new Error(`Erro ${resposta.status} ao acessar a API`)
    erro.status = resposta.status
    throw erro
  }

  return resposta.json()
}