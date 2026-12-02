import { useNavigate } from 'react-router-dom'
import FormProduto from '../components/FormProduto'
import { criarProduto } from '../services/produtosService'

export default function Cadastro() {
  const navigate = useNavigate()

  async function handleSubmit(dados) {
    await criarProduto(dados) // se falhar, o erro sobe para o formulário
    navigate('/')
  }

  return (
    <section>
      <h1 className="mb-4 text-center text-2xl font-bold">Novo produto</h1>
      <FormProduto onSubmit={handleSubmit} textoBotao="Cadastrar produto" />
    </section>
  )
}