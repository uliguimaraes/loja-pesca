import { useParams } from 'react-router-dom'

export default function Detalhes() {
  const { id } = useParams()
  return <h1 className="text-2xl font-bold">Detalhes do produto {id}</h1>
}