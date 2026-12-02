import { NavLink } from 'react-router-dom'
import useCarrinho from '../hooks/useCarrinho'
import useAuth from '../hooks/useAuth'
import useTema from '../hooks/useTema'

const classeLink = ({ isActive }) =>
  `rounded px-3 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
    isActive ? 'bg-sky-700 text-white' : 'text-sky-100 hover:bg-sky-800'
  }`

export default function Header() {
  const { totalItens: quantidadeCarrinho } = useCarrinho()
  const { usuario, sair } = useAuth()
  const { tema, alternar } = useTema()
  const escuro = tema === 'dark'

  return (
    <header className="bg-sky-900 shadow dark:bg-slate-950">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3"
      >
        <span className="text-lg font-bold text-white">🎣 Pesca Total</span>

        <div className="flex flex-wrap items-center gap-1">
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

          {usuario ? (
            <>
              <span className="px-3 py-2 text-sm text-sky-100">
                Olá, {usuario.nome}
              </span>
              <button
                type="button"
                onClick={sair}
                className="rounded border border-sky-300 px-3 py-2 text-sm font-medium text-sky-100 hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Sair
              </button>
            </>
          ) : (
            <NavLink to="/login" className={classeLink}>
              Entrar
            </NavLink>
          )}

          <button
            type="button"
            onClick={alternar}
            aria-pressed={escuro}
            aria-label={escuro ? 'Ativar tema claro' : 'Ativar tema escuro'}
            className="rounded border border-sky-300 px-3 py-2 text-sm text-sky-100 hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <span aria-hidden="true">{escuro ? '☀️ Claro' : '🌙 Escuro'}</span>
          </button>
        </div>
      </nav>
    </header>
  )
}