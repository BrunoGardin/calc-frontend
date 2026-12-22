// Lógica da calculadora "Contas de janeiro": tudo que não depende de tela.

export const ENTRA = [
    { id: "salario", label: "Salário líquido", periodo: "por mês" },
    { id: "decimo", label: "Parte do 13º que vai usar em janeiro", periodo: "só em janeiro" },
    { id: "outras", label: "Outras entradas (bico, comissão)", periodo: "por mês" },
];

export const FIXAS = [
    { id: "moradia", label: "Moradia (aluguel, prestação, condomínio)" },
    { id: "luz", label: "Luz, água e gás" },
    { id: "net", label: "Internet e celular" },
    { id: "mercado", label: "Mercado e alimentação" },
    { id: "transp", label: "Transporte e combustível" },
    { id: "outfix", label: "Outras contas do mês" },
];

export const ANO = [
    { id: "ipva", label: "IPVA" },
    { id: "iptu", label: "IPTU" },
    { id: "material", label: "Material escolar" },
    { id: "matricula", label: "Matrícula e uniforme" },
    { id: "cartao", label: "Compras de fim de ano no cartão" },
    { id: "outano", label: "Outra conta de começo de ano" },
];

export const TODOS = [...ENTRA, ...FIXAS, ...ANO];

export const MESES = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

export const CORES = {
    fixas: "#3A3A3A",
    ano: "#d50304",
    sobra: "#1E7F4F",
    falta: "#BDBDBD",
};

export function valoresIniciais() {
    const valores = {};
    TODOS.forEach((f) => { valores[f.id] = ""; });
    const parcelas = {};
    ANO.forEach((a) => { parcelas[a.id] = 1; });
    return { valores, parcelas };
}

// Limite por campo: até 7 dígitos antes da vírgula, ou seja, R$ 9.999.999,99.
export const MAX_DIGITOS_INTEIROS = 7;
export const VALOR_MAXIMO = 9_999_999.99;

// Roda a cada tecla: só deixa números, uma vírgula, 2 casas decimais e no máximo 7 dígitos inteiros.
export function limparEntrada(texto) {
    let s = String(texto || "").replace(/[^\d,.]/g, "");

    // Quem digita "12.5" ou "12.50" quer dizer centavos: troca o ponto pela vírgula.
    if (!s.includes(",")) s = s.replace(/\.(\d{0,2})$/, (m, dec) =>
        /^\d{1,3}(\.\d{3})+$/.test(s) ? m : `,${dec}`);

    const [inteiroBruto, ...resto] = s.split(",");
    const inteiro = inteiroBruto.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, MAX_DIGITOS_INTEIROS);
    if (!resto.length) return inteiro;

    const decimais = resto.join("").replace(/\D/g, "").slice(0, 2);
    return `${inteiro || "0"},${decimais}`;
}

// Aceita "1.234,56", "1234,56", "1234.56" e "1.234". Negativo ou inválido vira 0; acima do limite vira o limite.
export function paraNumero(texto) {
    let s = String(texto || "").replace(/[^\d,.]/g, "");
    if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
    else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    const n = parseFloat(s);
    return Number.isFinite(n) && n > 0 ? Math.min(n, VALOR_MAXIMO) : 0;
}

export const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const formatarValor = (texto) =>
    paraNumero(limparEntrada(texto)).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function calcular({ valores, parcelas }) {
    // limparEntrada aqui também protege contra valores antigos salvos no navegador.
    const v = (id) => paraNumero(limparEntrada(valores[id]));

    const fixas = FIXAS.reduce((s, f) => s + v(f.id), 0);

    // Janeiro, fevereiro e março. Cada conta de começo de ano é dividida pelas parcelas escolhidas.
    const meses = [0, 1, 2].map((i) => {
        const entra = v("salario") + v("outras") + (i === 0 ? v("decimo") : 0);
        const ano = ANO.reduce((s, a) => {
            const n = Number(parcelas[a.id]) || 1;
            return s + (i < n ? v(a.id) / n : 0);
        }, 0);
        // Arredonda para centavos para evitar "-0,00" e restos de ponto flutuante.
        const sobra = Math.round((entra - fixas - ano) * 100) / 100 || 0;
        return { nome: MESES[i], entra, ano, sobra };
    });

    const preenchido = TODOS.some((f) => v(f.id) > 0);
    const janeiro = meses[0];

    const total = Math.max(janeiro.entra, fixas + janeiro.ano) || 1;
    const segmentos = [
        { valor: fixas, cor: CORES.fixas, label: "Contas de todo mês" },
        { valor: janeiro.ano, cor: CORES.ano, label: "Começo de ano" },
        { valor: Math.max(janeiro.sobra, 0), cor: CORES.sobra, label: "Sobra" },
        { valor: Math.max(-janeiro.sobra, 0), cor: CORES.falta, label: "Falta" },
    ]
        .filter((s) => s.valor > 0)
        .map((s) => ({ ...s, porcentagem: (s.valor / total) * 100 }));

    const maiorConta = ANO
        .map((a) => ({ label: a.label, valor: v(a.id) / (Number(parcelas[a.id]) || 1) }))
        .sort((a, b) => b.valor - a.valor)[0];

    const parcelasLongas = ANO
        .filter((a) => v(a.id) > 0 && Number(parcelas[a.id]) > 3)
        .map((a) => Number(parcelas[a.id]));
    const ultimoMes = parcelasLongas.length ? MESES[Math.max(...parcelasLongas) - 1] : "";

    const dicas = [];
    if (janeiro.sobra < 0 && meses[1].sobra >= 0)
        dicas.push("Janeiro aperta, mas fevereiro respira. Parcelar uma das contas de começo de ano pode equilibrar o mês. Compare antes o valor à vista com o parcelado.");
    if (meses.every((m) => m.sobra < 0))
        dicas.push("As contas passam do que entra nos três meses. Comece revendo o que muda de mês a mês, como mercado, delivery e assinaturas.");
    if (janeiro.sobra > 0)
        dicas.push("Sobrou? Separe uma parte assim que o dinheiro cair, antes de gastar. É o começo da sua reserva para imprevistos.");
    if (v("ipva") || v("iptu"))
        dicas.push("Confira no site da Secretaria da Fazenda do seu estado e da sua prefeitura se existe desconto para pagar IPVA e IPTU à vista.");
    if (ultimoMes)
        dicas.push(`Atenção: ainda ficam parcelas de começo de ano até ${ultimoMes}.`);

    return {
        preenchido,
        meses,
        janeiro,
        segmentos,
        maiorConta: maiorConta && maiorConta.valor > 0 ? maiorConta : null,
        dicas,
    };
}
