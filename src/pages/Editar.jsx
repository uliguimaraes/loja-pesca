import { useCallback } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useCarrinho from '../hooks/useCarrinho'
import { buscarProduto, atualizarProduto } from '../services/produtosService'
import FormProduto from '../components/FormProduto'
import Loading from '../components/Loading'
import MensagemErro from '../components/MensagemErro'

export default function Editar() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { sincronizarProduto } = useCarrinho()

  const buscar = useCallback(() => buscarProduto(id), [id])
  const { dados: produto, carregando, erro, recarregar } = useFetch(buscar)

  async function handleSubmit(dados) {
    const atualizado = await atualizarProduto(id, { ...dados, id: produto.id })
    sincronizarProduto(atualizado) // ajusta o carrinho ao novo estoque
    navigate('/')
  }

  if (carregando) return <Loading texto="Carregando produto..." />

  if (erro?.status === 404) {
    return (
      <div role="alert" className="py-12 text-center">
        <h1 className="text-2xl font-bold">Produto não encontrado</h1>
        <Link
          to="/"
          className="mt-4 inline-block rounded bg-sky-700 px-4 py-2 text-white hover:bg-sky-800"
        >
          Voltar para a Home
        </Link>
      </div>
    )
  }

  if (erro) {
    return (
      <MensagemErro
        mensagem="Não foi possível carregar o produto."
        onTentarNovamente={recarregar}
      />
    )
  }

  return (
    <section>
      <h1 className="mb-4 text-center text-2xl font-bold">Editar produto</h1>
      <FormProduto
        valoresIniciais={produto}
        onSubmit={handleSubmit}
        textoBotao="Salvar alterações"
      />
    </section>
  )
}