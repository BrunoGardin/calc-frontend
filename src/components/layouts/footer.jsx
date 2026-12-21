import seloFebraban from "../../assets/selo-febraban.png"
import seloGPTW from "../../assets/selo-gptw.png"
import logoVermelha from "../../assets/logo-vermelho.svg"

export default function Footer() {
    const navItems = [
        {
            title: "Crédito",
            description: [{
                subtitle: "Cartão com Desconto em Folha",
                ref: "https://poupacred.com.br/credito-consignado/"
            },
            {
                subtitle: "Consórcio",
                ref: "https://poupacred.com.br/consorcio/"
            },
            {
                subtitle: "Crédito com Imóvel de Veículo",
                ref: "https://poupacred.com.br/consorcio/"
            },
            {
                subtitle: "Empréstimo com Veículo como Garantia",
                ref: "https://poupacred.com.br/consorcio/"
            },
            {
                subtitle: "Financiamento de imóveis",
                ref: "https://poupacred.com.br/consorcio/"
            },
            {
                subtitle: "Cartão de crédito",
                ref: "https://poupacred.com.br/consorcio/"
            }
        ]},
        {
            title: "Consórcios",
            description: [{
                subtitle: "Consórcio",
                ref: "https://poupacred.com.br/consorcio/"
            }
        ]},
        {
            title: "Institucional",
            description: [{
                subtitle: "Nossos escritórios",
                ref: "https://poupacred.com.br/nossos-escritorios/"
            },
            {
                subtitle: "Funcionários",
                ref: "https://sistema.poupacred.com.br/funcionarios-certificado"
            },
            {
                subtitle: "Ética - canal de denúncia",
                ref: "https://sistema.poupacred.com.br/denuncia-anonima"
            },
            {
                subtitle: "Fale conosco",
                ref: "https://poupacred.com.br/fale-conosco/"
            },
            {
                subtitle: "Sobre nós",
                ref: "https://poupacred.com.br/sobre-a-poupacred/"
            },
            {
                subtitle: "Trabalhe conosco",
                ref: "https://sistema.poupacred.com.br/trabalhe-conosco/vagas"
            },
            {
                subtitle: "Transparência e Igualdade Salarial",
                ref: "http://poupacred.com.br/wp-content/uploads/2026/10/RelatorioIgualdadeSalarialLote_2026_2_29826853000169.pdf"
            }
        ]}
    ]

    return(
        <footer className="px-[319.5px] pt-22.5 bg-surface w-full h-170.25 font-display flex-col">
            <div className="flex justify-between">
                {navItems.map((item, i) => (
                    <div key={i}>
                        <span className="block text-[1.25rem] font-semibold mb-3">{item.title}</span>
                        <ul>
                            {item.description.map((link, j) => (
                                <li key={j} className="h-7.5 flex items-center">
                                    <a href={link.ref} className="hover:text-poupa">{link.subtitle}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className="flex justify-center h-[100.27px] gap-15 mt-12 mb-6">
                <span className="flex-1 h-0.5 self-center bg-stroke-surface" />
                <img src={seloFebraban} alt="" className="shrink-0" />
                <img src={seloGPTW} alt="" className="shrink-0" />
                <span className="flex-1 h-0.5 self-center bg-stroke-surface" />
            </div>
            <p className="text-[13px] text-footer pb-6">2024 © Todos os Direitos reservados | Poupacred | Rua Desbravador Ceará, 465 | Presidente Prudente - SP</p>
            <div className="mt-12 flex justify-between">
                <a href="https://poupacred.com.br/"><img src={logoVermelha} alt="" /></a>
                <div className="flex gap-10 text-[18px] text-poupa">
                    <a href="https://poupacred.com.br/politica-de-privacidade" className="hover:underline">Privacidade</a>
                    <a href="https://poupacred.com.br/correspondentes" className="hover:underline">Bancos Parceiros</a>
                    <a href="https://poupacred.com.br/tarifas-bancarias" className="hover:underline">Tarifas</a>
                </div>
            </div>
        </footer>
    )
}
