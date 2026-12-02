import { request, requestComTotal } from './api'

export const listarProdutos = () => request('/produtos')

export function listarPagina({ pagina, limite, busca, categoria, ordem }) {
  const params = new URLSearchParams({ _page: pagina, _limit: limite })

  const termo = busca.trim()
  if (termo) {
    // nome_like é uma expressão regular: escapa os caracteres especiais
    params.set('nome_like', termo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  }
  if (categoria) params.set('categoria', categoria)
  if (ordem) {
    params.set('_sort', 'preco')
    params.set('_order', ordem === 'menor' ? 'asc' : 'desc')
  }

  return requestComTotal(`/produtos?${params.toString()}`)
}

export const buscarProduto = (id) => request(`/produtos/${id}`)

export const criarProduto = (produto) =>
  request('/produtos', { method: 'POST', body: JSON.stringify(produto) })

export const atualizarProduto = (id, produto) =>
  request(`/produtos/${id}`, { method: 'PUT', body: JSON.stringify(produto) })

export const excluirProduto = (id) =>
  request(`/produtos/${id}`, { method: 'DELETE' })