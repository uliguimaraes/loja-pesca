export default function MensagemErro({ mensagem, onTentarNovamente }) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-md rounded border border-red-300 bg-red-50 p-6 text-center"
    >
      <p className="font-semibold text-red-800">Ops, algo deu errado</p>
      <p className="mt-1 text-sm text-red-700">{mensagem}</p>
      {onTentarNovamente && (
        <button
          type="button"
          onClick={onTentarNovamente}
          className="mt-4 rounded bg-red-700 px-4 py-2 text-white hover:bg-red-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
        >
          Tentar novamente
        </button>
      )}
    </div>
  )
}