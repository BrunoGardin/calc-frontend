import { NavLink, useLocation } from "react-router-dom"
import logoBranca from "../../assets/logo-branco.svg"
import { podeAcessar } from "../../utils/progresso"

const navItems = [
    { id: 1, label: "Indicação", path: "/calc-1" },
    { id: 2, label: "Presente", path: "/calc-2" },
    { id: 3, label: "Calculadora", path: "/calc-3" },
]

export default function Header() {
    const { pathname } = useLocation();
    // Etapa atual: 1, 2 ou 3. Em qualquer outra rota (ex.: Home) vale 0, e nada fica clicável.
    // Nas etapas, fica clicável todo passo já liberado nesta sessão (ver utils/progresso).
    const etapaAtual = navItems.find((item) => item.path === pathname)?.id ?? 0;

    return(
        <div className="flex w-full fixed top-0 z-50 bg-linear-to-l from-gradient-inicio to-gradient-fim py-3.25 px-[319.5px] items-center justify-between">
            <a
                href="https://poupacred.com.br/"
                className="flex"
            >
                <img src={logoBranca} alt="Poupacred" className="w-47.75 h-8.25" />
            </a>
            <nav className="flex w-[40%] h-17 justify-center justify-self-center font-display rounded-full">
                <ol className="flex items-center w-full">
                    {navItems.map((item, i) => {
                        const conteudo = (isActive = false) => (
                            <>
                                <p className={`flex items-center justify-center font-bold w-10 h-10 border rounded-full text-white text-xl leading-none lining-nums tabular-nums ${isActive ? "bg-poupa border-poupa outline-3 outline-white" : "bg-transparent"}`}>{item.id}</p>
                                <p className={`mt-1 text-xs text-white ${isActive ? "font-bold" : ""}`}>{item.label}</p>
                            </>
                        );

                        return (
                            <li key={item.id} className="relative flex-1">
                            {i < navItems.length - 1 && (
                                <span className={`absolute top-5 left-[calc(50%+2rem)] right-[calc(-50%+2rem)] h-px bg-white ${item.id < etapaAtual ? "" : "opacity-40"}`}></span>
                            )}
                            {etapaAtual > 0 && podeAcessar(item.id) ? (
                                <NavLink
                                    to={item.path}
                                    className={({ isActive }) =>
                                        `relative z-10 flex flex-col items-center ${isActive ? "text-poupa" : "text-black"}`
                                        }
                                            >
                                                {({ isActive }) => conteudo(isActive)}
                                            </NavLink>
                                        ) : (
                                            <div className="relative z-10 flex flex-col items-center text-black opacity-40 cursor-default">
                                                {conteudo()}
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        </ol>
                    </nav>
        </div>
        
    )
}
