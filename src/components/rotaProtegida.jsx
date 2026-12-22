import { Navigate } from "react-router-dom"
import { podeAcessar, etapaLiberada, ROTA_DA_ETAPA } from "../utils/progresso"

// Se a pessoa tentar abrir um passo que ainda não liberou, volta para o passo onde parou.
export default function RotaProtegida({ etapa, children }) {
    if (!podeAcessar(etapa)) {
        return <Navigate to={ROTA_DA_ETAPA[etapaLiberada()]} replace />;
    }
    return children;
}
