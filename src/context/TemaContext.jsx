import { createContext, useEffect, useState } from 'react'

export const TemaContext = createContext(null)

const CHAVE = 'pesca-tema'

function lerInicial() {
  try {
    const salvo = localStorage.getItem(CHAVE)
    if (salvo === 'dark' || salvo === 'light') return salvo
  } catch {
    // sem acesso ao armazenamento
  }
  // sem escolha salva: segue a preferência do sistema
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function TemaProvider({ children }) {
  const [tema, setTema] = useState(lerInicial)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'dark')
    try {
      localStorage.setItem(CHAVE, tema)
    } catch {
      // segue sem persistir
    }
  }, [tema])

  function alternar() {
    setTema((atual) => (atual === 'dark' ? 'light' : 'dark'))
  }

  return (
    <TemaContext.Provider value={{ tema, alternar }}>
      {children}
    </TemaContext.Provider>
  )
}