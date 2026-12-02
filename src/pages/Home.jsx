import { useCallback, useEffect, useMemo, useState } from 'react'
import useFetch from '../hooks/useFetch'
import useCarrinho from '../hooks/useCarrinho'
import {
  listarProdutos,
  listarPagina,
  excluirProduto,
} from '../services/produtosService'
import CardProduto from '../components/CardProduto'
import Loading from '../components/Loading'
import MensagemErro from '../components/MensagemErro'
import ModalConfirmacao from '../components/ModalConfirmacao'

const LIMITE = 8

const classeControle =
  'mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-300'

const classeBotaoPagina =
  'rounded border border-slate-300 bg-white px-4 py-2 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-40'

export default function Home() {
  const { remover } = useCarrinho()

  // Filtros e página
  const [buscaDigitada, setBuscaDigitada] = useState('')
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('')
  const [ordem, setOrdem] = useState('')
  const [pagina, setPagina] = useState(1)

  // Espera o usuário parar de digitar antes de consultar a API
  useEffect(() => {
    const t = setTimeout(() => {
      setBusca(buscaDigitada)
      setPagina(1)
    }, 400)
    return () => clearTimeout(t)
  }, [buscaDigitada])

  // Lista de categorias (todas, independente da página)
  const { dados: todos, recarregar: recarregarCategorias } =
    useFetch(listarProdutos)
  const categorias = useMemo(
    () =>
      [...new Set((todos ?? []).map((p) => p.categoria).filter(Boolean))].sort(
        (a, b) => a.localeCompare(b, 'pt-BR'),
      ),
    [todos],
  )

  // Página atual de produtos
  const buscar = useCallback(
    () => listarPagina({ pagina, limite: LIMITE, busca, categoria, ordem }),
    [pagina, busca, categoria, ordem],
  )
  const { dados, carregando, erro, recarregar } = useFetch(buscar)

  const produtos = dados?.itens ?? []
  const total = dados?.total ?? 0
  const totalPaginas = Math.max(1, Math.ceil(total / LIMITE))
  const temFiltro = Boolean(busca || categoria || ordem)

  // Se a última página ficou vazia (ex.: após excluir), volta uma
  useEffect(() => {
    if (!carregando && dados && dados.itens.length === 0 && pagina > 1) {
      setPagina(pagina - 1)
    }
  }, [carregando, dados, pagina])

  // Exclusão
  const [paraExcluir, setParaExcluir] = useState(null)
  const [excluindo, setExcluindo] = useState(false)
  const [erroExclusao, setErroExclusao] = useState('')

  async function confirmarExclusao() {
    setExcluindo(true)
    setErroExclusao('')
    try {
      await excluirProduto(paraExcluir.id)
      remover(paraExcluir.id)
      setParaExcluir(null)
      recarregar()
      recarregarCategorias()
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
    setBuscaDigitada('')
    setBusca('')
    setCategoria('')
    setOrdem('')
    setPagina(1)
  }

  function mudarCategoria(valor) {
    setCategoria(valor)
    setPagina(1)
  }

  function mudarOrdem(valor) {
    setOrdem(valor)
    setPagina(1)
  }

  function renderLista() {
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
        <div className="py-12 text-center">
          <p className="text-slate-600">
            {temFiltro
              ? 'Nenhum produto corresponde aos filtros.'
              : 'Nenhum produto cadastrado ainda.'}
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
      )
    }

    return (
      <>
        <p role="status" className="mb-3 text-sm text-slate-600">
          {total} produto(s) encontrado(s)
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {produtos.map((produto) => (
            <CardProduto
              key={produto.id}
              produto={produto}
              onExcluir={setParaExcluir}
            />
          ))}
        </div>

        <nav
          aria-label="Paginação"
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={() => setPagina((p) => p - 1)}
            disabled={pagina <= 1}
            className={classeBotaoPagina}
          >
            ← Anterior
          </button>
          <span className="text-sm text-slate-700">
            Página {pagina} de {totalPaginas}
          </span>
          <button
            type="button"
            onClick={() => setPagina((p) => p + 1)}
            disabled={pagina >= totalPaginas}
            className={classeBotaoPagina}
          >
            Próxima →
          </button>
        </nav>
      </>
    )
  }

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
            value={buscaDigitada}
            onChange={(e) => setBuscaDigitada(e.target.value)}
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
            onChange={(e) => mudarCategoria(e.target.value)}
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
            onChange={(e) => mudarOrdem(e.target.value)}
            className={classeControle}
          >
            <option value="">Padrão</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
          </select>
        </div>
      </form>

      {erroExclusao && !paraExcluir && (
        <p role="alert" className="mb-4 rounded bg-red-50 p-3 text-red-800">
          {erroExclusao}
        </p>
      )}

      {renderLista()}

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