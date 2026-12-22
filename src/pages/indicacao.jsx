import Header from "../components/layouts/header"
import Footer from "../components/layouts/footer"
import Hero from "../components/layouts/hero"
import { useId, useState } from "react"
import { LuUserRound } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { concluirEtapa } from "../utils/progresso";

const TOTAL_AMIGOS = 3;

function formatarTelefone(valor) {
    const digitos = valor.replace(/\D/g, "").slice(0, 11);
    if (digitos.length <= 2) return digitos.replace(/^(\d{0,2})/, digitos ? "($1" : "");
    if (digitos.length <= 6) return digitos.replace(/^(\d{2})(\d+)/, "($1) $2");
    if (digitos.length <= 10) return digitos.replace(/^(\d{2})(\d{4})(\d+)/, "($1) $2-$3");
    return digitos.replace(/^(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
}

function validarAmigo({ nome, telefone }) {
    const erros = {};
    if (!nome.trim()) erros.nome = "Informe o nome completo";
    const digitos = telefone.replace(/\D/g, "");
    if (!digitos) erros.telefone = "Informe o telefone";
    else if (digitos.length < 10) erros.telefone = "Telefone inválido";
    return erros;
}

export default function Indicacao(){

    const baseId = useId();
    const navigate = useNavigate();

    const [amigos, setAmigos] = useState(
        Array.from({ length: TOTAL_AMIGOS }, () => ({ nome: "", telefone: "" }))
    );
    const [tentouEnviar, setTentouEnviar] = useState(false);

    const erros = amigos.map(validarAmigo);
    const formularioValido = erros.every((e) => Object.keys(e).length === 0);

    function atualizarAmigo(index, campo, valor) {
        setAmigos((atual) =>
            atual.map((amigo, i) =>
                i === index
                    ? { ...amigo, [campo]: campo === "telefone" ? formatarTelefone(valor) : valor }
                    : amigo
            )
        );
    }

    function handleSubmit(e) {
        e.preventDefault();
        setTentouEnviar(true);
        if (!formularioValido) return;
        concluirEtapa(1);
        navigate("/calc-2");
    }

    const classeInput = (temErro) =>
        `border p-2 rounded-xl ${temErro ? "border-red-500" : "border-gray-400"}`;

    return(
        <div>
            <Header />

            <Hero
                etiqueta="Passo 1"
                titulo="Indique seus amigos"
                descricao="Indique três amigos que trabalham de carteira assinada e que autorizaram a indicação. Você só precisa informar o nome e o celular de cada um."
            />

            <form noValidate onSubmit={handleSubmit} className="pb-10 px-[319.5px]">

                {amigos.map((amigo, index) => {
                    const nomeId = `${baseId}-nome-${index}`;
                    const telefoneId = `${baseId}-telefone-${index}`;
                    const erroNome = tentouEnviar && erros[index].nome;
                    const erroTelefone = tentouEnviar && erros[index].telefone;

                    return (
                        <div key={index} className="mt-10 h-auto shadow-xl rounded-2xl p-5 inset-shadow-card flex flex-col gap-2">
                            <div className="flex gap-2">
                                <div className="h-12 w-12 self-center flex items-center justify-center bg-stroke-poupa rounded-2xl">
                                    <LuUserRound className="w-8 h-18 text-poupa"/>
                                </div>
                                <span className="h-auto w-[2.75px] bg-poupa"></span>
                                <div className="">
                                    <p className="font-bold text-xl flex flex-col">Amigo {index + 1}</p>
                                    <p>Dados para indicação</p>
                                </div>
                                <p className="text-gray-400 ml-auto">{index + 1} de {TOTAL_AMIGOS}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <div className="flex flex-col">
                                    <label htmlFor={nomeId}>Nome Completo <span className="text-poupa">*</span></label>
                                    <input
                                        type="text"
                                        id={nomeId}
                                        name={`amigo-${index}-nome`}
                                        required
                                        value={amigo.nome}
                                        onChange={(e) => atualizarAmigo(index, "nome", e.target.value)}
                                        placeholder="Ex: João da Silva"
                                        aria-invalid={!!erroNome}
                                        className={classeInput(erroNome)}
                                    />
                                    {erroNome && <span className="text-red-500 text-sm mt-1">{erroNome}</span>}
                                </div>
                                <div className="flex flex-col">
                                    <label htmlFor={telefoneId}>Telefone <span className="text-poupa">*</span></label>
                                    <input
                                        type="tel"
                                        id={telefoneId}
                                        name={`amigo-${index}-telefone`}
                                        required
                                        inputMode="numeric"
                                        value={amigo.telefone}
                                        onChange={(e) => atualizarAmigo(index, "telefone", e.target.value)}
                                        placeholder="(00) 00000-0000"
                                        aria-invalid={!!erroTelefone}
                                        className={classeInput(erroTelefone)}
                                    />
                                    {erroTelefone && <span className="text-red-500 text-sm mt-1">{erroTelefone}</span>}
                                </div>
                            </div>
                        </div>
                    );
                })}

                <button
                    type="submit"
                    className={`flex justify-self-end font-bold text-white bg-poupa p-2 rounded-2xl duration-100 mt-10 ${
                        formularioValido ? "hover:cursor-pointer hover:scale-105" : "opacity-50 cursor-not-allowed"
                    }`}
                >
                    Continuar
                </button>
            </form>

            <Footer />
        </div>
    )
}
