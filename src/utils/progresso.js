// Guarda até qual passo a pessoa já chegou nesta sessão do navegador.
// sessionStorage: vale enquanto a aba estiver aberta; fechou, começa do Passo 1 de novo.
//
// 0 = nada feito
// 1 = indicação enviada  -> libera /calc-2 (Presente)
// 2 = presente escolhido -> libera /calc-3 (Calculadora)

const CHAVE = "cltclube_etapa";

export const ROTA_DA_ETAPA = {
    1: "/calc-1",
    2: "/calc-2",
    3: "/calc-3",
};

export function etapaConcluida() {
    try {
        const n = Number(sessionStorage.getItem(CHAVE));
        return Number.isInteger(n) && n >= 0 && n <= 2 ? n : 0;
    } catch {
        return 0;
    }
}

// Só avança: concluir o Passo 1 de novo (ex.: "Indicar mais 3 amigos") não tira o acesso já liberado.
export function concluirEtapa(etapa) {
    try {
        if (etapa > etapaConcluida()) sessionStorage.setItem(CHAVE, String(etapa));
    } catch { /* sem storage: segue sem gravar */ }
}

// A etapa N só pode ser acessada se a etapa N-1 foi concluída.
export const podeAcessar = (etapa) => etapa <= etapaConcluida() + 1;

// Passo mais avançado que a pessoa pode abrir agora.
export const etapaLiberada = () => Math.min(etapaConcluida() + 1, 3);
