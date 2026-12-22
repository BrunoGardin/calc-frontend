// Faixa vermelha logo abaixo do Header fixo (o pt-23.5 compensa a altura dele).
export default function Hero({ etiqueta, titulo, descricao, children }) {
    return (
        <section className="pt-23.5 bg-linear-to-l from-gradient-inicio to-gradient-fim text-white font-display">
            <div className="px-[319.5px] py-10">
                {etiqueta && <p className="font-bold text-sm">{etiqueta}</p>}
                <h1 className="text-4xl font-bold mt-2">{titulo}</h1>
                {descricao && <p className="text-lg mt-3">{descricao}</p>}
                {children}
            </div>
        </section>
    )
}
