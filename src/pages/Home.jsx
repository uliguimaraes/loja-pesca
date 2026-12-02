import { useEffect, useMemo, useState } from 'react'
import useFetch from '../hooks/useFetch'
import useCarrinho from '../hooks/useCarrinho'
import { listarProdutos, excluirProduto } from '../services/produtosService'
import CardProduto from '../components/CardProduto'
import Loading from '../components/Loading'
import MensagemErro from '../components/MensagemErro'
import ModalConfirmacao from '../components/ModalConfirmacao'

const classeControle =
  'mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-300'

export default function Home() {
  const { dados, carregando, erro, recarregar } = useFetch(listarProdutos)
  const { remover } = useCarrinho()

  const [produtos, setProdutos] = useState([])
  const [paraExcluir, setParaExcluir] = useState(null)
  const [excluindo, setExcluindo] = useState(false)
  const [erroExclusao, setErroExclusao] = useState('')

  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('')
  const [ordem, setOrdem] = useState('')

  useEffect(() => {
    if (dados) setProdutos(dados)
  }, [dados])

  // Categorias existentes, sem repetir, em ordem alfabética
  const categorias = useMemo(
    () =>
      [...new Set(produtos.map((p) => p.categoria).filter(Boolean))].sort(
        (a, b) => a.localeCompare(b, 'pt-BR'),
      ),
    [produtos],
  )

  // Aplica busca, filtro e ordenação sobre a lista
  const visiveis = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    let lista = produtos.filter((p) => {
      const combinaNome = p.nome.toLowerCase().includes(termo)
      const combinaCategoria = !categoria || p.categoria === categoria
      return combinaNome && combinaCategoria
    })
    if (ordem === 'menor') lista = [...lista].sort((a, b) => a.preco - b.preco)
    if (ordem === 'maior') lista = [...lista].sort((a, b) => b.preco - a.preco)
    return lista
  }, [produtos, busca, categoria, ordem])

  async function confirmarExclusao() {
    setExcluindo(true)
    setErroExclusao('')
    try {
      await excluirProduto(paraExcluir.id)
      remover(paraExcluir.id)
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

  function limparFiltros() {
    setBusca('')
    setCategoria('')
    setOrdem('')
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

  const temFiltro = busca || categoria || ordem

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Produtos</h1>

      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="mb-6 grid gap-3 rounded-xl bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="lg:col-span-2">
          <label htmlFor="busca" className="font-medium text-slate-800">
            Buscar por nome
          </label>
          <input
            id="busca"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Ex.: vara, anzol, linha..."
            className={classeControle}
          />
        </div>

        <div>
          <label htmlFor="categoria" className="font-medium text-slate-800">
            Categoria
          </label>
          <select
            id="categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className={classeControle}
          >
            <option value="">Todas</option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="ordem" className="font-medium text-slate-800">
            Ordenar por preço
          </label>
          <select
            id="ordem"
            value={ordem}
            onChange={(e) => setOrdem(e.target.value)}
            className={classeControle}
          >
            <option value="">Padrão</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
          </select>
        </div>
      </form>

      <p role="status" className="mb-3 text-sm text-slate-600">
        {visiveis.length} produto(s) encontrado(s)
      </p>

      {erroExclusao && !paraExcluir && (
        <p role="alert" className="mb-4 rounded bg-red-50 p-3 text-red-800">
          {erroExclusao}
        </p>
      )}

      {visiveis.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-slate-600">
            Nenhum produto corresponde aos filtros.
          </p>
          {temFiltro && (
            <button
              type="button"
              onClick={limparFiltros}
              className="mt-3 rounded border border-slate-300 px-4 py-2 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Limpar filtros
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visiveis.map((produto) => (
            <CardProduto
              key={produto.id}
              produto={produto}
              onExcluir={setParaExcluir}
            />
          ))}
        </div>
      )}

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