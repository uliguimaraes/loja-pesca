import { useRef, useState } from 'react'

const VAZIO = {
  nome: '',
  descricao: '',
  preco: '',
  imagem: '',
  estoque: '',
  categoria: '',
}

function validar(v) {
  const erros = {}

  if (v.nome.trim().length < 3) {
    erros.nome = 'O nome é obrigatório e precisa ter pelo menos 3 caracteres.'
  }
  if (!v.descricao.trim()) {
    erros.descricao = 'A descrição é obrigatória.'
  }

  const preco = Number(String(v.preco).replace(',', '.'))
  if (String(v.preco).trim() === '' || Number.isNaN(preco) || preco <= 0) {
    erros.preco = 'Informe um preço válido, maior que zero.'
  }

  if (!/^https?:\/\//i.test(String(v.imagem).trim())) {
    erros.imagem =
      'A URL da imagem é obrigatória e deve começar com http:// ou https://.'
  }

  const estoque = Number(v.estoque)
  if (
    String(v.estoque).trim() === '' ||
    !Number.isInteger(estoque) ||
    estoque < 0
  ) {
    erros.estoque = 'O estoque deve ser um número inteiro maior ou igual a zero.'
  }

  return erros
}

const classeInput = (temErro) =>
  `mt-1 w-full rounded border px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 ${
    temErro
      ? 'border-red-500 focus:ring-red-300'
      : 'border-slate-300 focus:ring-sky-300'
  }`

export default function FormProduto({
  valoresIniciais,
  onSubmit,
  textoBotao = 'Salvar',
}) {
  const [valores, setValores] = useState({ ...VAZIO, ...valoresIniciais })
  const [erros, setErros] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [erroEnvio, setErroEnvio] = useState('')

  const nomeRef = useRef(null)
  const descricaoRef = useRef(null)
  const precoRef = useRef(null)
  const imagemRef = useRef(null)
  const estoqueRef = useRef(null)

  function handleChange(e) {
    const { name, value } = e.target
    setValores((atual) => ({ ...atual, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setErroEnvio('')

    const novosErros = validar(valores)
    setErros(novosErros)

    const campos = [
      ['nome', nomeRef],
      ['descricao', descricaoRef],
      ['preco', precoRef],
      ['imagem', imagemRef],
      ['estoque', estoqueRef],
    ]
    const primeiro = campos.find(([nome]) => novosErros[nome])
    if (primeiro) {
      primeiro[1].current?.focus()
      return
    }

    setEnviando(true)
    try {
      await onSubmit({
        nome: valores.nome.trim(),
        descricao: valores.descricao.trim(),
        preco: Number(String(valores.preco).replace(',', '.')),
        imagem: valores.imagem.trim(),
        estoque: Number(valores.estoque),
        categoria: String(valores.categoria || '').trim(),
      })
    } catch {
      setErroEnvio('Não foi possível salvar o produto. Tente novamente.')
      setEnviando(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto flex max-w-xl flex-col gap-4 rounded-xl bg-white p-6 shadow-sm"
    >
      <div>
        <label htmlFor="nome" className="font-medium text-slate-800">
          Nome
        </label>
        <input
          ref={nomeRef}
          id="nome"
          name="nome"
          type="text"
          value={valores.nome}
          onChange={handleChange}
          aria-invalid={erros.nome ? 'true' : 'false'}
          aria-describedby={erros.nome ? 'erro-nome' : undefined}
          className={classeInput(erros.nome)}
        />
        {erros.nome && (
          <p id="erro-nome" role="alert" className="mt-1 text-sm text-red-700">
            {erros.nome}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="descricao" className="font-medium text-slate-800">
          Descrição
        </label>
        <textarea
          ref={descricaoRef}
          id="descricao"
          name="descricao"
          rows={4}
          value={valores.descricao}
          onChange={handleChange}
          aria-invalid={erros.descricao ? 'true' : 'false'}
          aria-describedby={erros.descricao ? 'erro-descricao' : undefined}
          className={classeInput(erros.descricao)}
        />
        {erros.descricao && (
          <p
            id="erro-descricao"
            role="alert"
            className="mt-1 text-sm text-red-700"
          >
            {erros.descricao}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="preco" className="font-medium text-slate-800">
          Preço (R$)
        </label>
        <input
          ref={precoRef}
          id="preco"
          name="preco"
          type="text"
          inputMode="decimal"
          value={valores.preco}
          onChange={handleChange}
          aria-invalid={erros.preco ? 'true' : 'false'}
          aria-describedby={erros.preco ? 'erro-preco' : undefined}
          className={classeInput(erros.preco)}
        />
        {erros.preco && (
          <p id="erro-preco" role="alert" className="mt-1 text-sm text-red-700">
            {erros.preco}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="imagem" className="font-medium text-slate-800">
          URL da imagem
        </label>
        <input
          ref={imagemRef}
          id="imagem"
          name="imagem"
          type="text"
          value={valores.imagem}
          onChange={handleChange}
          aria-invalid={erros.imagem ? 'true' : 'false'}
          aria-describedby={erros.imagem ? 'erro-imagem' : undefined}
          className={classeInput(erros.imagem)}
        />
        {erros.imagem && (
          <p
            id="erro-imagem"
            role="alert"
            className="mt-1 text-sm text-red-700"
          >
            {erros.imagem}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="estoque" className="font-medium text-slate-800">
          Estoque
        </label>
        <input
          ref={estoqueRef}
          id="estoque"
          name="estoque"
          type="number"
          min="0"
          step="1"
          value={valores.estoque}
          onChange={handleChange}
          aria-invalid={erros.estoque ? 'true' : 'false'}
          aria-describedby={erros.estoque ? 'erro-estoque' : undefined}
          className={classeInput(erros.estoque)}
        />
        {erros.estoque && (
          <p
            id="erro-estoque"
            role="alert"
            className="mt-1 text-sm text-red-700"
          >
            {erros.estoque}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="categoria" className="font-medium text-slate-800">
          Categoria (opcional)
        </label>
        <input
          id="categoria"
          name="categoria"
          type="text"
          value={valores.categoria}
          onChange={handleChange}
          className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-300"
        />
      </div>

      {erroEnvio && (
        <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-800">
          {erroEnvio}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="rounded bg-sky-700 px-4 py-3 font-medium text-white hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {enviando ? 'Salvando...' : textoBotao}
      </button>
    </form>
  )
}