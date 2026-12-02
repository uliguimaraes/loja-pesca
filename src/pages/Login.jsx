import { useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import { autenticar } from '../services/authService'

const classeInput = (temErro) =>
  `mt-1 w-full rounded border px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 ${
    temErro
      ? 'border-red-500 focus:ring-red-300'
      : 'border-slate-300 focus:ring-sky-300'
  }`

export default function Login() {
  const { usuario, entrar } = useAuth()
  const navigate = useNavigate()
  const local = useLocation()
  const destino = local.state?.de || '/'

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erros, setErros] = useState({})
  const [erroEnvio, setErroEnvio] = useState('')
  const [enviando, setEnviando] = useState(false)

  const emailRef = useRef(null)
  const senhaRef = useRef(null)

  if (usuario) return <Navigate to="/" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setErroEnvio('')

    const novosErros = {}
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      novosErros.email = 'Informe um e-mail válido.'
    }
    if (senha.length === 0) {
      novosErros.senha = 'A senha é obrigatória.'
    }
    setErros(novosErros)

    if (novosErros.email) {
      emailRef.current?.focus()
      return
    }
    if (novosErros.senha) {
      senhaRef.current?.focus()
      return
    }

    setEnviando(true)
    try {
      const encontrado = await autenticar(email, senha)
      if (!encontrado) {
        setErroEnvio('E-mail ou senha incorretos.')
        setEnviando(false)
        return
      }
      entrar(encontrado)
      navigate(destino, { replace: true })
    } catch {
      setErroEnvio(
        'Não foi possível entrar. Verifique se a API está no ar e tente novamente.',
      )
      setEnviando(false)
    }
  }

  return (
    <section>
      <h1 className="mb-4 text-center text-2xl font-bold">Entrar</h1>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto flex max-w-sm flex-col gap-4 rounded-xl bg-white p-6 shadow-sm"
      >
        <div>
          <label htmlFor="email" className="font-medium text-slate-800">
            E-mail
          </label>
          <input
            ref={emailRef}
            id="email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={erros.email ? 'true' : 'false'}
            aria-describedby={erros.email ? 'erro-email' : undefined}
            className={classeInput(erros.email)}
          />
          {erros.email && (
            <p
              id="erro-email"
              role="alert"
              className="mt-1 text-sm text-red-700"
            >
              {erros.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="senha" className="font-medium text-slate-800">
            Senha
          </label>
          <input
            ref={senhaRef}
            id="senha"
            type="password"
            autoComplete="current-password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            aria-invalid={erros.senha ? 'true' : 'false'}
            aria-describedby={erros.senha ? 'erro-senha' : undefined}
            className={classeInput(erros.senha)}
          />
          {erros.senha && (
            <p
              id="erro-senha"
              role="alert"
              className="mt-1 text-sm text-red-700"
            >
              {erros.senha}
            </p>
          )}
        </div>

        {erroEnvio && (
          <p
            role="alert"
            className="rounded bg-red-50 p-3 text-sm text-red-800"
          >
            {erroEnvio}
          </p>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="rounded bg-sky-700 px-4 py-3 font-medium text-white hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>

        <p className="text-center text-sm text-slate-500">
          Usuário de teste: admin@pescatotal.com / 123456
        </p>
      </form>
    </section>
  )
}