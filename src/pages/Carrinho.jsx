import { useState } from 'react'
import { Link } from 'react-router-dom'
import useCarrinho from '../hooks/useCarrinho'

const formatarPreco = (valor) =>
  Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function Carrinho() {
  const { itens, totalGeral, aumentar, diminuir, remover, limpar } =
    useCarrinho()
  const [avisos, setAvisos] = useState({})

  function handleAumentar(id) {
    const resultado = aumentar(id)
    setAvisos((atual) => ({
      ...atual,
      [id]: resultado.ok ? '' : resultado.mensagem,
    }))
  }

  function handleDiminuir(id) {
    diminuir(id)
    setAvisos((atual) => ({ ...atual, [id]: '' }))
  }

  if (itens.length === 0) {
    return (
      <div className="py-12 text-center">
        <h1 className="text-2xl font-bold">Seu carrinho está vazio</h1>
        <p className="mt-2 text-slate-600">
          Adicione produtos para vê-los aqui.
        </p>
        <Link
          to="/"
          className="mt-4 inline-block rounded bg-sky-700 px-4 py-2 text-white hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          Ver produtos
        </Link>
      </div>
    )
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Carrinho</h1>

      <ul className="flex flex-col gap-3">
        {itens.map((item) => (
          <li
            key={item.id}
            className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold text-slate-900">{item.nome}</h2>
                <p className="text-sm text-slate-600">
                  Preço unitário: {formatarPreco(item.preco)} · Estoque
                  máximo: {item.estoque}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDiminuir(item.id)}
                  disabled={item.quantidade <= 1}
                  aria-label={`Diminuir quantidade de ${item.nome}`}
                  className="h-9 w-9 rounded border border-slate-300 text-lg hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>
                <span
                  className="w-8 text-center font-semibold"
                  aria-label={`Quantidade: ${item.quantidade}`}
                >
                  {item.quantidade}
                </span>
                <button
                  type="button"
                  onClick={() => handleAumentar(item.id)}
                  aria-label={`Aumentar quantidade de ${item.nome}`}
                  className="h-9 w-9 rounded border border-slate-300 text-lg hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="font-bold text-sky-800">
                  {formatarPreco(item.preco * item.quantidade)}
                </p>
                <button
                  type="button"
                  onClick={() => remover(item.id)}
                  className="text-sm text-red-700 underline focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                >
                  Remover
                </button>
              </div>
            </div>

            {avisos[item.id] && (
              <p role="alert" className="mt-2 text-sm font-medium text-amber-700">
                {avisos[item.id]}
              </p>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white p-4 shadow-sm">
        <p className="text-xl font-bold">
          Total: <span className="text-sky-800">{formatarPreco(totalGeral)}</span>
        </p>
        <button
          type="button"
          onClick={limpar}
          className="rounded border border-red-300 px-4 py-2 text-red-700 hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
        >
          Limpar carrinho
        </button>
      </div>
    </section>
  )
}