import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { buscarPedido } from '../services/pedidosService'
import Loading from '../components/Loading'
import MensagemErro from '../components/MensagemErro'

const formatarPreco = (valor) =>
  Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function Confirmacao() {
  const { id } = useParams()
  const buscar = useCallback(() => buscarPedido(id), [id])
  const { dados: pedido, carregando, erro, recarregar } = useFetch(buscar)

  if (carregando) return <Loading texto="Carregando pedido..." />

  if (erro?.status === 404) {
    return (
      <div role="alert" className="py-12 text-center">
        <h1 className="text-2xl font-bold">Pedido não encontrado</h1>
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
        mensagem="Não foi possível carregar o pedido."
        onTentarNovamente={recarregar}
      />
    )
  }

  return (
    <section className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-green-800">
        ✓ Compra realizada com sucesso!
      </h1>
      <p className="mt-1 text-slate-600">
        Pedido nº {pedido.id} ·{' '}
        {new Date(pedido.data).toLocaleString('pt-BR')}
      </p>

      <ul className="mt-4 divide-y divide-slate-200">
        {pedido.itens.map((item) => (
          <li
            key={item.produtoId}
            className="flex justify-between gap-3 py-2 text-slate-800"
          >
            <span>
              {item.quantidade}× {item.nome}
            </span>
            <span className="font-medium">
              {formatarPreco(item.preco * item.quantidade)}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-right text-xl font-bold">
        Total: <span className="text-sky-800">{formatarPreco(pedido.total)}</span>
      </p>

      <Link
        to="/"
        className="mt-6 inline-block rounded bg-sky-700 px-4 py-2 text-white hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        Continuar comprando
      </Link>
    </section>
  )
}