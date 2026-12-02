import useFetch from '../hooks/useFetch'
import { listarProdutos } from '../services/produtosService'
import CardProduto from '../components/CardProduto'
import Loading from '../components/Loading'
import MensagemErro from '../components/MensagemErro'

export default function Home() {
  const { dados: produtos, carregando, erro, recarregar } =
    useFetch(listarProdutos)

  function handleExcluir(produto) {
    // implementado na etapa 8 (confirmação + DELETE + remover do carrinho)
    console.log('Excluir', produto.id)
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

  if (!produtos || produtos.length === 0) {
    return (
      <p className="py-12 text-center text-slate-600">
        Nenhum produto cadastrado ainda.
      </p>
    )
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Produtos</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {produtos.map((produto) => (
          <CardProduto
            key={produto.id}
            produto={produto}
            onExcluir={handleExcluir}
          />
        ))}
      </div>
    </section>
  )
}