import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import RotaProtegida from './components/RotaProtegida'
import Home from './pages/Home'
import Detalhes from './pages/Detalhes'
import Carrinho from './pages/Carrinho'
import Cadastro from './pages/Cadastro'
import Editar from './pages/Editar'
import Favoritos from './pages/Favoritos'
import Confirmacao from './pages/Confirmacao'
import Login from './pages/Login'
import NaoEncontrada from './pages/NaoEncontrada'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/produto/:id" element={<Detalhes />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/confirmacao/:id" element={<Confirmacao />} />
        <Route path="/login" element={<Login />} />

        <Route element={<RotaProtegida />}>
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/editar/:id" element={<Editar />} />
        </Route>

        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}