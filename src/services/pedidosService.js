import { request } from './api'

export const criarPedido = (pedido) =>
  request('/pedidos', { method: 'POST', body: JSON.stringify(pedido) })

export const buscarPedido = (id) => request(`/pedidos/${id}`)

export const reduzirEstoque = (id, novoEstoque) =>
  request(`/produtos/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ estoque: novoEstoque }),
  })