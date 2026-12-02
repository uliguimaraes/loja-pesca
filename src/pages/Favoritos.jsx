import { useCallback, useEffect } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useFavoritos from '../hooks/useFavoritos'
import { buscarProduto } from '../services/produtosService'
import CardProduto from '../components/CardProduto'
import Loading from '../components/Loading'
import MensagemErro from '../components/MensagemErro'

export default function Favoritos() {
  const { ids, remover } = useFavoritos()

  // Só recarrega quando a lista de ids muda
  const chave = ids.join(',')
  const buscar = useCallback(async () => {
    const idsAtuais = chave ? chave.split(',') : []
    const resultados = await Promise.all(
      idsAtuais.map(async (id) => {
        try {
          return { id, produto: await buscarProduto(id) }
        } catch (e) {
          if (e.status === 404) return { id, produto: null }
          throw e
        }
      }),
    )
    return resultados
  }, [chave])

  const { dados, carregando, erro, recarregar } = useFetch(buscar)

  // Remove dos favoritos os produtos que foram excluídos
  useEffect(() => {
    if (!dados) return
    dados.filter((r) => r.produto === null).forEach((r) => remover(r.id))
  }, [dados])

  if (carregando) return <Loading texto="Carregando favoritos..." />

  if (erro) {
    return (
      <MensagemErro
        mensagem="Não foi possível carregar os favoritos. Verifique se a API está no ar."
        onTentarNovamente={recarregar}
      />
    )
  }

  const produtos = (dados ?? []).map((r) => r.produto).filter(Boolean)

  if (produtos.length === 0) {
    return (
      <div className="py-12 text-center">
        <h1 className="text-2xl font-bold">Você ainda não tem favoritos</h1>
        <p className="mt-2 text-slate-600">
          Toque no coração de um produto para guardá-lo aqui.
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
      <h1 className="mb-4 text-2xl font-bold">Favoritos</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {produtos.map((p) => (
          <CardProduto key={p.id} produto={p} onExcluir={() => {}} />
        ))}
      </div>
    </section>
  )
}