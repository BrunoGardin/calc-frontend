import { Link } from "react-router-dom"
import Header from "../components/layouts/header"
import Footer from "../components/layouts/footer"
import Hero from "../components/layouts/hero"
import { concluirEtapa } from "../utils/progresso"
import { LuReceipt, LuWallet, LuTreePalm, LuClock } from "react-icons/lu";

const presentes = [
    {
        id: "contas-janeiro",
        titulo: "Contas de janeiro",
        descricao: "Veja quanto sobra depois do IPVA, IPTU e material escolar.",
        Icone: LuReceipt,
        path: "/calc-3",
    },
    {
        id: "pis-2027",
        titulo: "Meu PIS 2027",
        descricao: "Descubra se você pode ter direito e quando cai.",
        Icone: LuWallet,
    },
    {
        id: "ferias",
        titulo: "Minhas férias",
        descricao: "Vale a pena vender 10 dias? A conta pronta.",
        Icone: LuTreePalm,
    },
    {
        id: "hora-extra",
        titulo: "Hora extra",
        descricao: "Confira hora extra e adicional noturno.",
        Icone: LuClock,
    },
];

const MENSAGEM_CONVITE =
    "Oi! Conheci o CLT Clube de Benefícios da Poupacred: ferramentas gratuitas para organizar as contas. Dá uma olhada: https://poupacred.com.br/";

function CardPresente({ titulo, descricao, Icone, path }) {
    const disponivel = Boolean(path);

    const conteudo = (
        <>
            <div className={`h-12 w-12 flex items-center justify-center rounded-full ${disponivel ? "bg-poupa" : "bg-gray-300"}`}>
                <Icone className="w-6 h-6 text-white" />
            </div>
            <p className="font-bold text-xl mt-3">{titulo}</p>
            <p className="text-gray-500 mt-1">{descricao}</p>
            <p className={`mt-auto pt-6 text-sm font-bold ${disponivel ? "text-poupa" : "text-gray-500"}`}>
                {disponivel ? "Abrir agora" : "Em breve"}
            </p>
        </>
    );

    const base = "h-full bg-white rounded-2xl p-5 flex flex-col border";

    if (!disponivel) {
        return (
            <div aria-disabled="true" className={`${base} border-gray-300 cursor-default`}>
                {conteudo}
            </div>
        );
    }

    return (
        <Link
            to={path}
            onClick={() => concluirEtapa(2)}
            className={`${base} border-poupa shadow-xl hover:cursor-pointer hover:scale-[1.02] duration-100`}
        >
            {conteudo}
        </Link>
    );
}

export default function Presente(){
    const linkWhatsApp = `https://wa.me/?text=${encodeURIComponent(MENSAGEM_CONVITE)}`;

    return(
        <div className="font-display bg-gray-100">
            <Header />

            <Hero
                etiqueta="CLT Clube de Benefícios"
                titulo={<>Pronto! Escolha<br />seu presente</>}
                descricao="Indicação recebida. Obrigada por confiar na gente."
            />

            <div className="px-[319.5px] pt-6 pb-14">
                <div className="grid grid-cols-2 gap-4">
                    {presentes.map((presente) => (
                        <CardPresente key={presente.id} {...presente} />
                    ))}
                </div>

                <div className="flex flex-col gap-4 mt-12">
                    <Link
                        to="/calc-1"
                        className="w-full text-center font-bold text-lg text-white bg-poupa p-3 rounded-2xl hover:cursor-pointer hover:scale-[1.01] duration-100"
                    >
                        Indicar mais 3 amigos
                    </Link>
                    <a
                        href={linkWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full text-center font-bold text-lg text-poupa bg-white border border-poupa p-3 rounded-2xl hover:cursor-pointer hover:scale-[1.01] duration-100"
                    >
                        Mandar o convite pelo WhatsApp
                    </a>
                </div>
            </div>

            <Footer />
        </div>
    )
}
