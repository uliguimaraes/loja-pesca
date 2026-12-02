import { Link } from 'react-router-dom'

const IMAGEM_SUBSTITUTA =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#e2e8f0"/><text x="50%" y="50%" font-family="sans-serif" font-size="24" fill="#64748b" text-anchor="middle" dominant-baseline="middle">Imagem indisponível</text></svg>`,
  )

const formatarPreco = (valor) =>
  Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function CardProduto({ produto, onExcluir }) {
  const esgotado = produto.estoque === 0

  return (
    <article className="flex flex-col overflow-hidden rounded-lg bg-white shadow">
      <div className="relative">
        <img
          src={produto.imagem}
          alt={produto.nome}
          onError={(e) => {
            e.currentTarget.onerror = null // evita loop se a substituta falhar
            e.currentTarget.src = IMAGEM_SUBSTITUTA
          }}
          className="h-48 w-full object-cover"
        />
        {esgotado && (
          <span className="absolute left-2 top-2 rounded bg-red-700 px-2 py-1 text-xs font-bold uppercase text-white">
            Esgotado
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h2 className="text-lg font-semibold">{produto.nome}</h2>
        <p className="text-xl font-bold text-sky-800">
          {formatarPreco(produto.preco)}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          <Link
            to={`/produto/${produto.id}`}
            className="rounded bg-sky-700 px-3 py-2 text-sm text-white hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Ver detalhes
          </Link>
          <Link
            to={`/editar/${produto.id}`}
            className="rounded border border-slate-300 px-3 py-2 text-sm hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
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