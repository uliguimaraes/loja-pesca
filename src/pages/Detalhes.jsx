import { useCallback, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useCarrinho from '../hooks/useCarrinho'
import { buscarProduto } from '../services/produtosService'
import Loading from '../components/Loading'
import MensagemErro from '../components/MensagemErro'

const IMAGEM_SUBSTITUTA =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450"><rect width="100%" height="100%" fill="#e2e8f0"/><text x="50%" y="50%" font-family="sans-serif" font-size="24" fill="#64748b" text-anchor="middle" dominant-baseline="middle">Imagem indisponível</text></svg>`,
  )

const formatarPreco = (valor) =>
  Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function Detalhes() {
  const { id } = useParams()

  // useCallback mantém a referência estável enquanto o id não muda
  const buscar = useCallback(() => buscarProduto(id), [id])
  const { dados: produto, carregando, erro, recarregar } = useFetch(buscar)

  // Hooks do carrinho: precisam ficar antes de qualquer return condicional
  const { itens, adicionar } = useCarrinho()
  const [aviso, setAviso] = useState('')
  const noCarrinho = itens.find((i) => String(i.id) === String(id))
  const quantidadeNoCarrinho = noCarrinho ? noCarrinho.quantidade : 0

  if (carregando) return <Loading texto="Carregando produto..." />

  // 404 do JSON Server = id inexistente; qualquer outro erro = API fora do ar
  if (erro?.status === 404) {
    return (
      <div role="alert" className="py-12 text-center">
        <h1 className="text-2xl font-bold">Produto não encontrado</h1>
        <p className="mt-2 text-slate-600">
          Não existe produto com o código {id}.
        </p>
        <Link
          to="/"
          className="mt-4 inline-block rounded bg-sky-700 px-4 py-2 text-white hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          Voltar para a Home
        </Link>
      </div>
    )
  }

  if (erro) {
    return (
      <MensagemErro
        mensagem="Não foi possível carregar o produto. Verifique se a API está no ar."
        onTentarNovamente={recarregar}
      />
    )
  }

  const esgotado = produto.estoque === 0
  const estoqueMaximo = !esgotado && quantidadeNoCarrinho >= produto.estoque
  const desativado = esgotado || estoqueMaximo

  function handleAdicionar() {
    const resultado = adicionar(produto)
    setAviso(resultado.ok ? '' : resultado.mensagem)
  }

  return (
    <article className="grid gap-6 md:grid-cols-2">
      <img
        src={produto.imagem}
        alt={produto.nome}
        onError={(e) => {
          e.currentTarget.onerror = null
          e.currentTarget.src = IMAGEM_SUBSTITUTA
        }}
        className="w-full rounded-xl bg-slate-100 object-contain"
      />

      <div className="flex flex-col gap-3">
        <Link
          to="/"
          className="text-sm text-sky-700 underline focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          ← Voltar para os produtos
        </Link>

        {produto.categoria && (
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {produto.categoria}
          </p>
        )}
        <h1 className="text-2xl font-bold text-slate-900">{produto.nome}</h1>
        <p className="text-3xl font-bold text-sky-800">
          {formatarPreco(produto.preco)}
        </p>
        <p className="text-slate-700">{produto.descricao}</p>

        <p className="text-sm text-slate-600">
          Estoque:{' '}
          <strong>
            {esgotado ? 'Esgotado' : `${produto.estoque} unidade(s)`}
          </strong>
        </p>

        <button
          type="button"
          onClick={handleAdicionar}
          disabled={desativado}
          className="mt-2 rounded bg-sky-700 px-4 py-3 font-medium text-white hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {esgotado ? 'Produto esgotado' : 'Adicionar ao carrinho'}
        </button>

        {estoqueMaximo && (
          <p role="alert" className="text-sm font-medium text-amber-700">
            Estoque máximo atingido
          </p>
        )}

        {aviso && !estoqueMaximo && (
          <p role="alert" className="text-sm font-medium text-amber-700">
            {aviso}
          </p>
        )}
      </div>
    </article>
  )
}