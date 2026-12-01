import { useParams } from 'react-router-dom'

export default function Editar() {
  const { id } = useParams()
  return <h1 className="text-2xl font-bold">Editar produto {id}</h1>
}