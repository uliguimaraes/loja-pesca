import { request } from './api'

export const listarProdutos = () => request('/produtos')

export const buscarProduto = (id) => request(`/produtos/${id}`)

export const criarProduto = (produto) =>
  request('/produtos', { method: 'POST', body: JSON.stringify(produto) })

export const atualizarProduto = (id, produto) =>
  request(`/produtos/${id}`, { method: 'PUT', body: JSON.stringify(produto) })

export const excluirProduto = (id) =>
  request(`/produtos/${id}`, { method: 'DELETE' })