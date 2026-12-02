export default function Loading({ texto = 'Carregando...' }) {
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-3 py-12 text-slate-600"
    >
      <span
        aria-hidden="true"
        className="h-6 w-6 animate-spin rounded-full border-4 border-sky-200 border-t-sky-700"
      />
      <span>{texto}</span>
    </div>
  )
}