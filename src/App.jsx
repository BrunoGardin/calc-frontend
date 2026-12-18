import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Indicacao from "./pages/indicacao";
import Presente from "./pages/presente";
import Calculadora from "./pages/calculadora";

export default function App(){
  return(
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/1" element={<Indicacao />} />
        <Route path="/2" element={<Presente />} />
        <Route path="/3" element={<Calculadora />} />
      </Routes>
    </>
  )
}