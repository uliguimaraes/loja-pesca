import { Link } from 'react-router-dom'

export default function NaoEncontrada() {
  return (
    <div className="py-12 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-slate-600">
        A página que você procurou não existe.
      </p>
      <Link
        to="/"
        className="mt-4 inline-block rounded bg-sky-700 px-4 py-2 text-white hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        Voltar para a Home
      </Link>
    </div>
  )
}