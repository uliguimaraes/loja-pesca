import { createContext, useState } from 'react'

export const AuthContext = createContext(null)

const CHAVE = 'pesca-usuario'

function lerSalvo() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) || null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(lerSalvo)

  function entrar(dados) {
    setUsuario(dados)
    try {
      localStorage.setItem(CHAVE, JSON.stringify(dados))
    } catch {
      // armazenamento indisponível: a sessão vale só até recarregar
    }
  }

  function sair() {
    setUsuario(null)
    try {
      localStorage.removeItem(CHAVE)
    } catch {
      // ignora
    }
  }

  return (
    <AuthContext.Provider value={{ usuario, entrar, sair }}>
      {children}
    </AuthContext.Provider>
  )
}