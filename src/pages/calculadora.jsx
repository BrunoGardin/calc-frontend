import { useEffect, useId, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import Header from "../components/layouts/header"
import Footer from "../components/layouts/footer"
import Hero from "../components/layouts/hero"
import mauricio from "../assets/Mauricio.png"
import { LuBanknote, LuHouse, LuReceipt, LuTriangleAlert, LuLightbulb } from "react-icons/lu";
import {
    ENTRA, FIXAS, ANO,
    valoresIniciais, calcular, brl, formatarValor, limparEntrada,
} from "../utils/contasJaneiro"

const CHAVE_STORAGE = "cltclube_janeiro";

const MENSAGEM_COMPARTILHAR =
    "Fiz minhas contas de janeiro numa calculadora grátis. Faz a sua também:";

const OPCOES_PARCELAS = Array.from({ length: 12 }, (_, i) => ({
    valor: i + 1,
    label: i === 0 ? "À vista" : `${i + 1}x`,
}));

const AVISOS = [
    "Os resultados desta calculadora são estimativas feitas só com os valores que você digitou. Eles não garantem nenhum resultado e não substituem orientação de um profissional.",
    "Se você quiser crédito, a Poupacred pode apresentar uma proposta de instituições financeiras parceiras. Toda proposta depende de análise e aprovação, e as condições, as taxas e o Custo Efetivo Total (CET) são informados antes da contratação.",
    "Valores, descontos e parcelamentos de IPVA, IPTU e outras contas dependem das regras do seu estado, da sua cidade e de cada empresa. Confirme sempre nos canais oficiais.",
    "Usar a ferramenta não obriga você a contratar nenhum produto ou serviço.",
    "Contrate só uma parcela que caiba no seu orçamento.",
];

function carregarSalvo() {
    const inicial = valoresIniciais();
    try {
        const salvo = JSON.parse(localStorage.getItem(CHAVE_STORAGE) || "{}");
        return {
            valores: { ...inicial.valores, ...salvo.valores },
            parcelas: { ...inicial.parcelas, ...salvo.parcelas },
        };
    } catch {
        return inicial;
    }
}

// Card de seção no mesmo padrão da Indicação: ícone, barrinha vermelha e título.
function Secao({ Icone, titulo, descricao, children }) {
    return (
        <section className="h-auto shadow-xl rounded-2xl p-5 inset-shadow-card flex flex-col gap-2 break-inside-avoid">
            <div className="flex gap-2">
                <div className="h-12 w-12 self-center flex items-center justify-center bg-stroke-poupa rounded-2xl">
                    <Icone className="w-7 h-7 text-poupa" />
                </div>
                <span className="h-auto w-[2.75px] bg-poupa"></span>
                <div>
                    <p className="font-bold text-xl">{titulo}</p>
                    {descricao && <p className="text-gray-500 text-sm">{descricao}</p>}
                </div>
            </div>
            {children}
        </section>
    );
}

function CampoValor({ id, label, periodo, valor, onChange }) {
    return (
        <div className="flex flex-col">
            <label htmlFor={id}>
                {label} {periodo && <span className="text-gray-400 text-sm">{periodo}</span>}
            </label>
            <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">R$</span>
                <input
                    type="text"
                    id={id}
                    inputMode="decimal"
                    placeholder="0,00"
                    maxLength={13}
                    value={valor}
                    onChange={(e) => onChange(limparEntrada(e.target.value))}
                    onBlur={(e) => e.target.value && onChange(formatarValor(e.target.value))}
                    className="w-full border border-gray-400 p-2 pl-10 rounded-xl text-right tabular-nums"
                />
            </div>
        </div>
    );
}

export default function Calculadora(){
    const baseId = useId();
    const [estado, setEstado] = useState(carregarSalvo);
    const resultado = useMemo(() => calcular(estado), [estado]);

    useEffect(() => {
        try { localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estado)); } catch { /* sem storage */ }
    }, [estado]);

    const setValor = (id, valor) =>
        setEstado((atual) => ({ ...atual, valores: { ...atual.valores, [id]: valor } }));
    const setParcelas = (id, n) =>
        setEstado((atual) => ({ ...atual, parcelas: { ...atual.parcelas, [id]: n } }));

    function limparTudo() {
        setEstado(valoresIniciais());
        try { localStorage.removeItem(CHAVE_STORAGE); } catch { /* sem storage */ }
    }

    const linkWhatsApp = `https://wa.me/?text=${encodeURIComponent(`${MENSAGEM_COMPARTILHAR} ${window.location.origin}/`)}`;
    const { janeiro, meses, segmentos, maiorConta, dicas, preenchido } = resultado;
    const falta = janeiro.sobra < 0;
    const textoGrande = brl(Math.abs(janeiro.sobra));

    const campo = (f, extra = {}) => (
        <CampoValor
            key={f.id}
            id={`${baseId}-${f.id}`}
            label={f.label}
            periodo={f.periodo}
            valor={estado.valores[f.id]}
            onChange={(v) => setValor(f.id, v)}
            {...extra}
        />
    );

    const classeBotao = "w-full text-center font-bold text-lg p-3 rounded-2xl hover:cursor-pointer hover:scale-[1.01] duration-100";

    return(
        <div className="font-display">
            <div className="print:hidden">
                <Header />
                <Hero
                    etiqueta="Passo 3"
                    titulo="Contas de janeiro"
                    descricao="Descubra quanto sobra (ou falta) de janeiro a março."
                />
            </div>

            <p className="hidden print:block font-bold text-lg px-6 pt-6">Minhas contas de janeiro · CLT Clube de Benefícios</p>

            <div className="px-[319.5px] pt-10 pb-14 grid grid-cols-3 gap-6 items-start print:block print:px-6">

                {/* Formulário */}
                <div className="col-span-2 min-w-0 flex flex-col gap-6">
                    <Secao Icone={LuBanknote} titulo="O que entra">
                        <div className="grid grid-cols-2 gap-3">
                            {ENTRA.map((f) => campo(f))}
                        </div>
                    </Secao>

                    <Secao Icone={LuHouse} titulo="Contas de todo mês">
                        <div className="grid grid-cols-2 gap-3">
                            {FIXAS.map((f) => campo(f))}
                        </div>
                    </Secao>

                    <Secao
                        Icone={LuReceipt}
                        titulo="Contas de começo de ano"
                        descricao="Coloque o valor total e em quantas vezes vai pagar. A gente espalha nos meses."
                    >
                        <div className="grid grid-cols-2 gap-3">
                            {ANO.map((f) => {
                                const selectId = `${baseId}-p-${f.id}`;
                                return (
                                    <div key={f.id} className="grid grid-cols-[1fr_6rem] gap-2 items-end">
                                        {campo(f)}
                                        <div className="flex flex-col">
                                            <label htmlFor={selectId} className="text-gray-400 text-sm">Vezes</label>
                                            <select
                                                id={selectId}
                                                value={estado.parcelas[f.id]}
                                                onChange={(e) => setParcelas(f.id, Number(e.target.value))}
                                                className="border border-gray-400 p-2 rounded-xl bg-white"
                                            >
                                                {OPCOES_PARCELAS.map((o) => (
                                                    <option key={o.valor} value={o.valor}>{o.label}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </Secao>

                    <div className="shadow-xl rounded-2xl px-5 pt-5 bg-stroke-poupa flex gap-4 items-end overflow-hidden print:hidden">
                        <img src={mauricio} alt="Mauricio, da Turma Canal Digital" className="h-36 w-auto" />
                        <p className="self-center pb-5">
                            Os valores ficam só no seu computador. A Poupacred não recebe nada do que você digita aqui.
                        </p>
                    </div>

                    <Secao Icone={LuTriangleAlert} titulo="Antes de decidir">
                        <ul className="list-disc pl-5 text-sm text-gray-600 flex flex-col gap-2">
                            {AVISOS.map((aviso) => <li key={aviso}>{aviso}</li>)}
                        </ul>
                    </Secao>
                </div>

                {/* Resultado: acompanha a rolagem ao lado do formulário */}
                <aside className="sticky top-28 min-w-0 flex flex-col gap-4 print:static print:mb-6">
                    <section aria-live="polite" className="bg-white shadow-xl rounded-2xl p-5 border-t-[5px] border-poupa break-inside-avoid">
                        <p className="text-gray-500 text-sm">Em janeiro vai {falta ? "faltar" : "sobrar"}</p>
                        <p className={`${textoGrande.length > 14 ? "text-2xl" : "text-4xl"} font-bold tabular-nums mt-1 wrap-anywhere ${!preenchido ? "" : falta ? "text-poupa" : "text-ok"}`}>
                            {textoGrande}
                        </p>

                        {!preenchido ? (
                            <p className="text-gray-500 text-sm mt-2">
                                Preencha o que entra e as suas contas. O resultado aparece aqui na hora.
                            </p>
                        ) : (
                            <>
                                {/* Um mês por linha: o valor tem a largura toda e não estoura a caixa. */}
                                <ul className="flex flex-col gap-1 mt-4">
                                    {meses.map((m) => (
                                        <li key={m.nome} className="flex justify-between items-center gap-2 bg-gray-100 rounded-xl px-3 py-2">
                                            <span className="text-sm text-gray-500">{m.nome}</span>
                                            <span className={`text-sm font-bold tabular-nums text-right min-w-0 wrap-anywhere ${m.sobra < 0 ? "text-poupa" : "text-ok"}`}>
                                                {m.sobra < 0 ? "−" : ""}{brl(Math.abs(m.sobra))}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex h-4 rounded-full overflow-hidden bg-gray-100 mt-4">
                                    {segmentos.map((s) => (
                                        <i key={s.label} className="block h-full" style={{ width: `${s.porcentagem.toFixed(1)}%`, background: s.cor }} />
                                    ))}
                                </div>
                                <ul className="flex flex-col gap-1 mt-3 text-sm">
                                    {segmentos.map((s) => (
                                        <li key={s.label} className="flex justify-between gap-2">
                                            <span className="flex items-center gap-2 min-w-0">
                                                <span className="w-2.5 h-2.5 shrink-0 rounded-sm" style={{ background: s.cor }} />
                                                {s.label}
                                            </span>
                                            <span className="tabular-nums text-right min-w-0 wrap-anywhere">{brl(s.valor)}</span>
                                        </li>
                                    ))}
                                </ul>

                                {maiorConta && (
                                    <p className="text-gray-500 text-sm mt-3">
                                        A conta de começo de ano que mais pesa em janeiro: <b className="text-black">{maiorConta.label}</b>, <span className="tabular-nums whitespace-nowrap">{brl(maiorConta.valor)}</span>.
                                    </p>
                                )}

                                {dicas.length > 0 && (
                                    <div className="flex gap-3 bg-gray-100 rounded-xl p-3 mt-4 inset-shadow-card text-sm">
                                        <div className="h-9 w-9 shrink-0 flex items-center justify-center bg-poupa rounded-full">
                                            <LuLightbulb className="w-5 h-5 text-white" />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            {dicas.map((d) => <p key={d}>{d}</p>)}
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </section>

                    <div className="flex flex-col gap-3 print:hidden">
                        <button type="button" onClick={() => window.print()} className={`${classeBotao} text-white bg-poupa`}>
                            Salvar em PDF
                        </button>
                        <a href={linkWhatsApp} target="_blank" rel="noopener noreferrer" className={`${classeBotao} text-poupa bg-white border border-poupa`}>
                            Mandar para um amigo
                        </a>
                        <Link to="/calc-2" className={`${classeBotao} text-poupa bg-white border border-poupa`}>
                            Ver outros presentes
                        </Link>
                        <button type="button" onClick={limparTudo} className={`${classeBotao} text-poupa bg-white border border-poupa`}>
                            Limpar tudo
                        </button>
                    </div>
                </aside>
            </div>

            <div className="print:hidden">
                <Footer />
            </div>
        </div>
    )
}
