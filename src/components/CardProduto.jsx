import { Link } from 'react-router-dom'
import useFavoritos from '../hooks/useFavoritos'

const IMAGEM_SUBSTITUTA =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#e2e8f0"/><text x="50%" y="50%" font-family="sans-serif" font-size="24" fill="#64748b" text-anchor="middle" dominant-baseline="middle">Imagem indisponível</text></svg>`,
  )

const formatarPreco = (valor) =>
  Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function CardProduto({ produto, onExcluir }) {
  const esgotado = produto.estoque === 0
  const estoqueBaixo = produto.estoque > 0 && produto.estoque <= 2

  const { ehFavorito, alternar } = useFavoritos()
  const favorito = ehFavorito(produto.id)

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:shadow-md">
      <div className="relative bg-slate-100">
        <img
          src={produto.imagem}
          alt={produto.nome}
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = IMAGEM_SUBSTITUTA
          }}
          className="aspect-[4/3] w-full object-contain"
        />

        <button
          type="button"
          onClick={() => alternar(produto.id)}
          aria-pressed={favorito}
          aria-label={
            favorito
              ? `Remover ${produto.nome} dos favoritos`
              : `Adicionar ${produto.nome} aos favoritos`
          }
          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-xl shadow hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span
            aria-hidden="true"
            className={favorito ? 'text-red-600' : 'text-slate-400'}
          >
            {favorito ? '♥' : '♡'}
          </span>
        </button>

        {esgotado && (
          <span className="absolute left-2 top-2 rounded bg-red-700 px-2 py-1 text-xs font-bold uppercase text-white">
            Esgotado
          </span>
        )}
        {estoqueBaixo && (
          <span className="absolute left-2 top-2 rounded bg-amber-500 px-2 py-1 text-xs font-bold uppercase text-white">
            Últimas unidades
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        {produto.categoria && (
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {produto.categoria}
          </p>
        )}
        <h2 className="text-base font-semibold leading-snug text-slate-900">
          {produto.nome}
        </h2>
        <p className="text-xl font-bold text-sky-800">
          {formatarPreco(produto.preco)}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          <Link
            to={`/produto/${produto.id}`}
            className="rounded bg-sky-700 px-3 py-2 text-sm font-medium text-white hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Ver detalhes
          </Link>
          <Link
            to={`/editar/${produto.id}`}
            className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Editar
          </Link>
          <button
            type="button"
            onClick={() => onExcluir(produto)}
            className="rounded border border-red-300 px-3 py-2 text-sm text-red-700 hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            Excluir
          </button>
        </div>
      </div>
    </article>
  )
}