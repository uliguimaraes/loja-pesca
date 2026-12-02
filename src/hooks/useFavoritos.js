import { useContext } from 'react'
import { FavoritosContext } from '../context/FavoritosContext'

export default function useFavoritos() {
  const contexto = useContext(FavoritosContext)
  if (!contexto) {
    throw new Error('useFavoritos deve ser usado dentro de FavoritosProvider')
  }
  return contexto
}