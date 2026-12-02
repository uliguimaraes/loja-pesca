import { createContext, useState, useMemo, useEffect } from 'react'
import { buscarProduto } from '../services/produtosService'

export const CarrinhoContext = createContext(null)

const CHAVE = 'pesca-carrinho'

function lerSalvo() {
  try {
    const bruto = localStorage.getItem(CHAVE)
    const lista = bruto ? JSON.parse(bruto) : []
    return Array.isArray(lista) ? lista : []
  } catch {
    return []
  }
}

// Compara ids como texto: funciona com id numérico ou string
const mesmoId = (a, b) => String(a) === String(b)

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([])
  const [carregado, setCarregado] = useState(false)

  // Ao abrir o site: lê só {id, quantidade} e revalida cada item na API
  useEffect(() => {
    let cancelado = false

    async function restaurar() {
      const salvos = lerSalvo()
      const validos = []

      for (const salvo of salvos) {
        try {
          const produto = await buscarProduto(salvo.id)
          const quantidade = Math.min(Number(salvo.quantidade), produto.estoque)
          if (quantidade >= 1) {
            validos.push({
              id: produto.id,
              nome: produto.nome,
              preco: produto.preco,
              imagem: produto.imagem,
              estoque: produto.estoque,
              quantidade,
            })
          }
        } catch {
          // produto excluído (404) ou API fora do ar: o item não volta
        }
      }

      if (!cancelado) {
        setItens(validos)
        setCarregado(true)
      }
    }

    restaurar()
    return () => {
      cancelado = true
    }
  }, [])

  // Sempre que o carrinho muda, salva apenas id e quantidade
  useEffect(() => {
    if (!carregado) return // evita apagar o salvo antes de restaurar
    try {
      localStorage.setItem(
        CHAVE,
        JSON.stringify(
          itens.map((i) => ({ id: i.id, quantidade: i.quantidade })),
        ),
      )
    } catch {
      // armazenamento indisponível: segue sem persistir
    }
  }, [itens, carregado])

  function adicionar(produto) {
    if (produto.estoque <= 0) {
      return { ok: false, mensagem: 'Produto esgotado.' }
    }

    const existente = itens.find((i) => mesmoId(i.id, produto.id))

    if (existente && existente.quantidade >= produto.estoque) {
      return { ok: false, mensagem: 'Estoque máximo atingido.' }
    }

    if (existente) {
      setItens(
        itens.map((i) =>
          mesmoId(i.id, produto.id)
            ? { ...i, quantidade: i.quantidade + 1, estoque: produto.estoque }
            : i,
        ),
      )
    } else {
      setItens([
        ...itens,
        {
          id: produto.id,
          nome: produto.nome,
          preco: produto.preco,
          imagem: produto.imagem,
          estoque: produto.estoque,
          quantidade: 1,
        },
      ])
    }
    return { ok: true }
  }

  function aumentar(id) {
    const item = itens.find((i) => mesmoId(i.id, id))
    if (!item) return { ok: false, mensagem: 'Item não encontrado.' }
    if (item.quantidade >= item.estoque) {
      return { ok: false, mensagem: 'Estoque máximo atingido.' }
    }
    setItens(
      itens.map((i) =>
        mesmoId(i.id, id) ? { ...i, quantidade: i.quantidade + 1 } : i,
      ),
    )
    return { ok: true }
  }

  function diminuir(id) {
    setItens(
      itens.map((i) =>
        mesmoId(i.id, id) && i.quantidade > 1
          ? { ...i, quantidade: i.quantidade - 1 }
          : i,
      ),
    )
  }

  function remover(id) {
    setItens(itens.filter((i) => !mesmoId(i.id, id)))
  }

  function limpar() {
    setItens([])
  }

  // Usado ao editar produto: ajusta quantidade ao novo estoque
  function sincronizarProduto(produto) {
    setItens(
      itens
        .filter((i) => !(mesmoId(i.id, produto.id) && produto.estoque === 0))
        .map((i) =>
          mesmoId(i.id, produto.id)
            ? {
                ...i,
                nome: produto.nome,
                preco: produto.preco,
                imagem: produto.imagem,
                estoque: produto.estoque,
                quantidade: Math.min(i.quantidade, produto.estoque),
              }
            : i,
        ),
    )
  }

  const totalItens = useMemo(
    () => itens.reduce((soma, i) => soma + i.quantidade, 0),
    [itens],
  )
  const totalGeral = useMemo(
    () => itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0),
    [itens],
  )

  const valor = {
    itens,
    totalItens,
    totalGeral,
    adicionar,
    aumentar,
    diminuir,
    remover,
    limpar,
    sincronizarProduto,
  }

  return (
    <CarrinhoContext.Provider value={valor}>{children}</CarrinhoContext.Provider>
  )
}