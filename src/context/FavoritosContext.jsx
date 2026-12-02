import { createContext, useEffect, useState } from 'react'

export const FavoritosContext = createContext(null)

const CHAVE = 'pesca-favoritos'

function lerSalvos() {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE) || '[]')
    return Array.isArray(lista) ? lista : []
  } catch {
    return []
  }
}

export function FavoritosProvider({ children }) {
  const [ids, setIds] = useState(lerSalvos)

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(ids))
    } catch {
      // armazenamento indisponível: segue sem persistir
    }
  }, [ids])

  const ehFavorito = (id) => ids.some((i) => String(i) === String(id))

  function alternar(id) {
    setIds((atual) =>
      atual.some((i) => String(i) === String(id))
        ? atual.filter((i) => String(i) !== String(id))
        : [...atual, id],
    )
  }

  function remover(id) {
    setIds((atual) => atual.filter((i) => String(i) !== String(id)))
  }

  return (
    <FavoritosContext.Provider value={{ ids, ehFavorito, alternar, remover }}>
      {children}
    </FavoritosContext.Provider>
  )
}