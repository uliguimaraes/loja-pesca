import { useState, useEffect, useCallback } from 'react'

export default function useFetch(funcaoBusca) {
  const [dados, setDados] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let cancelado = false

    async function carregar() {
      setCarregando(true)
      setErro(null)
      try {
        const resultado = await funcaoBusca()
        if (!cancelado) setDados(resultado)
      } catch (e) {
        if (!cancelado) setErro(e)
      } finally {
        if (!cancelado) setCarregando(false)
      }
    }

    carregar()
    return () => {
      cancelado = true // limpeza: evita atualizar estado de página já fechada
    }
  }, [funcaoBusca, tentativa])

  const recarregar = useCallback(() => setTentativa((t) => t + 1), [])

  return { dados, carregando, erro, recarregar }
}