import { NavLink } from 'react-router-dom'
import useCarrinho from '../hooks/useCarrinho'

const classeLink = ({ isActive }) =>
  `rounded px-3 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
    isActive ? 'bg-sky-700 text-white' : 'text-sky-100 hover:bg-sky-800'
  }`

export default function Header() {
  const { totalItens: quantidadeCarrinho } = useCarrinho()

  return (
    <header className="bg-sky-900 shadow">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3"
      >
        <span className="text-lg font-bold text-white">🎣 Pesca Total</span>

        <div className="flex flex-wrap gap-1">
          <NavLink to="/" end className={classeLink}>
            Início
          </NavLink>
          <NavLink to="/favoritos" className={classeLink}>
            Favoritos
          </NavLink>
          <NavLink to="/carrinho" className={classeLink}>
            Carrinho ({quantidadeCarrinho})
            <span className="sr-only"> itens</span>
          </NavLink>
          <NavLink to="/cadastro" className={classeLink}>
            Novo produto
          </NavLink>
        </div>
      </nav>
    </header>
  )
}