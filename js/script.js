// Tópico 23: Variáveis e tipos
const nomeEmpresa = "TechFix";
let anoFundacao = 2024;
let valorServico = 120;
let clienteVip = true;
let orcamentoGratis = true;

console.log("Empresa:", nomeEmpresa, "| Tipo:", typeof nomeEmpresa);
console.log("Ano de fundação:", anoFundacao, "| Tipo:", typeof anoFundacao);
console.log("Orçamento grátis:", orcamentoGratis, "| Tipo:", typeof orcamentoGratis);

// Tópico 24: Operadores aritméticos, lógicos e relacionais
let anoAtual = new Date().getFullYear();
let anosDeMercado = anoAtual - anoFundacao;
let precoComPix = valorServico * 0.9; // 10% de desconto no Pix
let ganhaBrinde = valorServico > 100 || clienteVip;

console.log("Anos de mercado:", anosDeMercado);
console.log("Valor com 10% de desconto no Pix: R$", precoComPix.toFixed(2));
console.log("Ganha brinde (serviço > 100 ou cliente VIP):", ganhaBrinde);

// Tópico 25: if, else e switch
let hora = new Date().getHours();
let saudacao = "";

if (hora < 12) {
  saudacao = "Bom dia";
} else if (hora < 18) {
  saudacao = "Boa tarde";
} else {
  saudacao = "Boa noite";
}

let lojaAberta = hora >= 9 && hora < 18;
let statusLoja = lojaAberta
  ? "Estamos com atendimento aberto agora (9h às 18h)."
  : "No momento estamos fora do horário comercial (9h às 18h), mas você pode pedir orçamento!";

let diaSemana = new Date().getDay();
let promocaoDoDia = "";

switch (diaSemana) {
  case 1:
    promocaoDoDia = "Segunda-feira: 10% de desconto na formatação no Pix.";
    break;
  case 2:
    promocaoDoDia = "Terça-feira: limpeza interna com diagnóstico grátis.";
    break;
  case 3:
    promocaoDoDia = "Quarta-feira: troca de SSD sem taxa de mão de obra no Pix.";
    break;
  case 4:
    promocaoDoDia = "Quinta-feira: revisão completa de rede e Wi-Fi.";
    break;
  case 5:
    promocaoDoDia = "Sexta-feira: película de brinde na troca de tela.";
    break;
  case 6:
    promocaoDoDia = "Sábado: atendimento expresso com prioridade.";
    break;
  default:
    promocaoDoDia = "Domingo: agendamento online liberado para a semana.";
}

console.log(`${saudacao}! ${statusLoja}`);
console.log("Promoção do dia:", promocaoDoDia);

alert(`${saudacao}! Bem-vindo à ${nomeEmpresa}.\n${statusLoja}\n${promocaoDoDia}`);