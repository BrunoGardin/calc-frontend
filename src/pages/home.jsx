import { Link } from "react-router-dom"
import Header from "../components/layouts/header"
import Footer from "../components/layouts/footer"
import Hero from "../components/layouts/hero"
import { LuUsersRound,LuGift,LuCalculator,LuShieldCheck,LuClock,LuTrophy } from "react-icons/lu";

const vantagens = [
    { Icone: LuGift, texto: "100% Gratuito" },
    { Icone: LuClock, texto: "Rápido e fácil" },
    { Icone: LuShieldCheck, texto: "Sem compromisso" },
];

export default function Home(){
    return(
        <main>
            <Header />

            <Hero
                etiqueta="CLT Clube de Benefícios"
                titulo="Bem-vindo ao CLT Clube de Benefícios!"
                descricao="Indique amigos e tenha acesso gratuito a ferramentas que ajudam você a organizar suas contas e planejar sua vida financeira. Veja como é fácil participar!"
            >
                <ul className="flex flex-wrap gap-3 mt-6">
                    {vantagens.map(({ Icone, texto }) => (
                        <li key={texto} className="flex items-center gap-2 bg-white/15 border border-white/40 rounded-full px-4 py-2 text-sm font-bold">
                            <Icone className="w-4 h-4" />
                            {texto}
                        </li>
                    ))}
                </ul>
            </Hero>

            <div className="h-auto pt-10 pb-10 px-[319.5px] font-display grid grid-cols-2 row-auto gap-6">
                <div className="h-auto shadow-xl rounded-2xl p-5 inset-shadow-card flex gap-4 items-center">
                    <div className="h-24 w-24 self-center flex items-center justify-center bg-stroke-poupa rounded-2xl">
                        <LuUsersRound className="w-24 h-18 text-poupa"/>
                        
                    </div>
                    <span className="h-full w-2 bg-poupa"></span>
                    <div className="flex flex-col gap-2">
                        <p className="text-poupa text-xs">Passo 1</p>
                        <p className="font-bold">Indique seus amigos</p>
                    </div>
                    <p>Indique três amigos que trabalham de carteira assinada e que autorizaram a indicação. Você só precisa informar o nome e o celular de cada um.</p>
                </div>
                <div className="h-auto shadow-xl rounded-2xl p-5 inset-shadow-card flex gap-4 items-center">
                    <div className="h-24 w-24 self-center flex items-center justify-center bg-stroke-poupa rounded-2xl">
                        <LuGift className="w-24 h-18 text-poupa"/>
                    </div>
                    <span className="h-full w-2 bg-poupa"></span>
                    <div className="flex flex-col gap-2">
                        <p className="text-poupa text-xs">Passo 2</p>
                        <p className="font-bold">Escolha seu presente</p>
                    </div>
                    <p>Selecione uma das ferramentas gratuitas do nosso Clube de Benefícios e escolha aquela que melhor atende às suas necessidades.</p>
                </div>
                <div className="h-auto shadow-xl rounded-2xl p-5 inset-shadow-card flex gap-4 items-center">
                    <div className="h-24 w-24 self-center flex items-center justify-center bg-stroke-poupa rounded-2xl">
                        <LuCalculator className="w-24 h-18 text-poupa"/>
                        
                    </div>
                    <span className="h-full w-2 bg-poupa"></span>
                    <div className="flex flex-col gap-2">
                        <p className="text-poupa text-xs">Passo 3</p>
                        <p className="font-bold">Organize sua vida financeira</p>
                    </div>
                    <p>Planeje suas despesas, acompanhe seus gastos e tenha mais controle sobre seu orçamento com as ferramentas da Poupacred.</p>
                </div>
                <div className="h-auto shadow-xl rounded-2xl p-5 bg-poupa flex gap-4 items-center text-white">
                    <div className="h-24 w-24 self-center flex items-center justify-center bg-stroke-poupa rounded-2xl">
                        <LuTrophy className="w-24 h-18 text-poupa"/>
                        
                    </div>
                    <span className="h-full w-2 bg-white"></span>
                    <div className="flex flex-col gap-2">
                        <p className="font-bold">Pronto para começar?</p>
                    </div>
                    <p>Seu próximo passo para uma vida financeira mais organizada está aqui.</p>
                    <Link to="/calc-1" className="flex justify-self-end font-bold text-poupa bg-white p-2 rounded-2xl hover:cursor-pointer hover:scale-105 duration-100">Começar</Link>
                </div>
            </div>
            <div className="flex justify-center items-center gap-2 text-gray-400 mb-10">
                <LuShieldCheck />
                <p>Sem custos e sem obrigação de contratação.</p>
            </div>
            <Footer />
        </main>
    )
} 