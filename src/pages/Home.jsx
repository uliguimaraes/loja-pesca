import { useEffect, useState } from 'react'
import useFetch from '../hooks/useFetch'
import useCarrinho from '../hooks/useCarrinho'
import { listarProdutos, excluirProduto } from '../services/produtosService'
import CardProduto from '../components/CardProduto'
import Loading from '../components/Loading'
import MensagemErro from '../components/MensagemErro'
import ModalConfirmacao from '../components/ModalConfirmacao'

export default function Home() {
  const { dados, carregando, erro, recarregar } = useFetch(listarProdutos)
  const { remover } = useCarrinho()

  const [produtos, setProdutos] = useState([])
  const [paraExcluir, setParaExcluir] = useState(null)
  const [excluindo, setExcluindo] = useState(false)
  const [erroExclusao, setErroExclusao] = useState('')

  // Copia os dados da API para um estado local editável
  useEffect(() => {
    if (dados) setProdutos(dados)
  }, [dados])

  async function confirmarExclusao() {
    setExcluindo(true)
    setErroExclusao('')
    try {
      await excluirProduto(paraExcluir.id)
      remover(paraExcluir.id) // sai do carrinho, se estiver lá
      setProdutos((atual) => atual.filter((p) => p.id !== paraExcluir.id))
      setParaExcluir(null)
    } catch {
      setErroExclusao('Não foi possível excluir o produto. Tente novamente.')
    } finally {
      setExcluindo(false)
    }
  }

  function cancelarExclusao() {
    setParaExcluir(null)
    setErroExclusao('')
  }

  if (carregando) return <Loading texto="Carregando produtos..." />

  if (erro) {
    return (
      <MensagemErro
        mensagem="Não foi possível carregar os produtos. Verifique se a API está no ar."
        onTentarNovamente={recarregar}
      />
    )
  }

  if (produtos.length === 0) {
    return (
      <p className="py-12 text-center text-slate-600">
        Nenhum produto cadastrado ainda.
      </p>
    )
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Produtos</h1>

      {erroExclusao && !paraExcluir && (
        <p role="alert" className="mb-4 rounded bg-red-50 p-3 text-red-800">
          {erroExclusao}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {produtos.map((produto) => (
          <CardProduto
            key={produto.id}
            produto={produto}
            onExcluir={setParaExcluir}
          />
        ))}
      </div>

      <ModalConfirmacao
        aberto={Boolean(paraExcluir)}
        titulo="Excluir produto"
        mensagem={
          paraExcluir
            ? `Tem certeza que deseja excluir "${paraExcluir.nome}"? Esta ação não pode ser desfeita.`
            : ''
        }
        textoConfirmar="Excluir"
        processando={excluindo}
        onConfirmar={confirmarExclusao}
        onCancelar={cancelarExclusao}
      />

      {erroExclusao && paraExcluir && (
        <p
          role="alert"
          className="fixed bottom-4 left-1/2 z-[60] -translate-x-1/2 rounded bg-red-700 px-4 py-2 text-white shadow-lg"
        >
          {erroExclusao}
        </p>
      )}
    </section>
  )
}