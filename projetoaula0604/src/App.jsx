import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Inicio from './pages/Inicio'
import MediaEscolar from './pages/MediaEscolar'
import Desconto from './pages/Desconto'
import CalculadoraMedia from './pages/CalculadoraMedia'
import SalarioFuncionario from './pages/SalarioFuncionario';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Inicio />} />
           <Route path="media"element={<MediaEscolar />}></Route>
           <Route path="desconto"element={<Desconto  />}></Route>
           <Route path="calculadoramedia"element={<CalculadoraMedia/>} ></Route>
           <Route path="salario" element={<SalarioFuncionario />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
