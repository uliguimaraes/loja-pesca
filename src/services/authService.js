import { request } from './api'

// Procura um usuário com esse e-mail e senha. Devolve o usuário (sem a senha) ou null.
export async function autenticar(email, senha) {
  const params = new URLSearchParams({ email: email.trim(), senha })
  const lista = await request(`/usuarios?${params.toString()}`)
  if (lista.length === 0) return null
  const { id, nome, email: emailUsuario } = lista[0]
  return { id, nome, email: emailUsuario }
}