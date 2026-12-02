import { useEffect, useRef } from 'react'

export default function ModalConfirmacao({
  aberto,
  titulo,
  mensagem,
  textoConfirmar = 'Confirmar',
  processando = false,
  onConfirmar,
  onCancelar,
}) {
  const cancelarRef = useRef(null)

  // Foca no botão Cancelar ao abrir e fecha com Esc
  useEffect(() => {
    if (!aberto) return
    cancelarRef.current?.focus()

    function aoTeclar(e) {
      if (e.key === 'Escape' && !processando) onCancelar()
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aberto, processando, onCancelar])

  if (!aberto) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal"
        aria-describedby="mensagem-modal"
        className="w-full max-w-sm rounded-xl bg-white p-6 text-slate-800 shadow-xl"
      >
        <h2 id="titulo-modal" className="text-lg font-bold">
          {titulo}
        </h2>
        <p id="mensagem-modal" className="mt-2 text-slate-600">
          {mensagem}
        </p>

        <div className="mt-6 flex justify-end gap-2">
          <button
            ref={cancelarRef}
            type="button"
            onClick={onCancelar}
            disabled={processando}
            className="rounded border border-slate-300 px-4 py-2 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirmar}
            disabled={processando}
            className="rounded bg-red-700 px-4 py-2 font-medium text-white hover:bg-red-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {processando ? 'Excluindo...' : textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  )
}