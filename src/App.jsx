import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/home";
import Indicacao from "./pages/indicacao";
import Presente from "./pages/presente";
import Calculadora from "./pages/calculadora";
import RotaProtegida from "./components/rotaProtegida";

export default function App(){
  return(
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calc-1" element={<Indicacao />} />
        <Route path="/calc-2" element={<RotaProtegida etapa={2}><Presente /></RotaProtegida>} />
        <Route path="/calc-3" element={<RotaProtegida etapa={3}><Calculadora /></RotaProtegida>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
