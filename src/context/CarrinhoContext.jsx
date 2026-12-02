import { createContext, useState, useMemo } from 'react'

export const CarrinhoContext = createContext(null)

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([])

  // Compara ids como texto: funciona com id numérico ou string
  const mesmoId = (a, b) => String(a) === String(b)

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

  // Usado na etapa 8 (excluir produto) e 7 (editar produto)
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