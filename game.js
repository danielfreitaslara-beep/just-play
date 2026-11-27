// Banco com 18 palavras organizadas em 3 níveis de dificuldade (6 palavras por nível)
const listaPalavras = [
  // Nível 1: Básico (palavras do dia a dia)
  {
    ingles: "APPLE",
    correta: "Maçã",
    opcoes: ["Maçã", "Banana", "Uva", "Laranja"],
    nivel: "Nível 1: Básico",
    dica: "'Apple' significa maçã (como o símbolo da famosa marca)."
  },
  {
    ingles: "WATER",
    correta: "Água",
    opcoes: ["Fogo", "Água", "Terra", "Vento"],
    nivel: "Nível 1: Básico",
    dica: "'Water' significa água."
  },
  {
    ingles: "BOOK",
    correta: "Livro",
    opcoes: ["Caderno", "Caneta", "Livro", "Mochila"],
    nivel: "Nível 1: Básico",
    dica: "'Book' significa livro (por isso 'notebook' é caderno de notas)."
  },
  {
    ingles: "FRIEND",
    correta: "Amigo",
    opcoes: ["Irmão", "Professor", "Vizinho", "Amigo"],
    nivel: "Nível 1: Básico",
    dica: "'Friend' significa amigo ou amiga."
  },
  {
    ingles: "HOUSE",
    correta: "Casa",
    opcoes: ["Escola", "Casa", "Prédio", "Rua"],
    nivel: "Nível 1: Básico",
    dica: "'House' significa casa."
  },
  {
    ingles: "HAPPY",
    correta: "Feliz",
    opcoes: ["Triste", "Cansado", "Feliz", "Bravo"],
    nivel: "Nível 1: Básico",
    dica: "'Happy' significa feliz (como em 'Happy Birthday')."
  },

  // Nível 2: Intermediário (ações e objetos da escola/rotina)
  {
    ingles: "WINDOW",
    correta: "Janela",
    opcoes: ["Porta", "Janela", "Parede", "Telhado"],
    nivel: "Nível 2: Intermediário",
    dica: "'Window' significa janela."
  },
  {
    ingles: "MORNING",
    correta: "Manhã",
    opcoes: ["Tarde", "Noite", "Manhã", "Madrugada"],
    nivel: "Nível 2: Intermediário",
    dica: "'Morning' significa manhã ('Good morning' = Bom dia)."
  },
  {
    ingles: "LEARN",
    correta: "Aprender",
    opcoes: ["Ensinar", "Escrever", "Aprender", "Esquecer"],
    nivel: "Nível 2: Intermediário",
    dica: "'Learn' é o verbo aprender."
  },
  {
    ingles: "WEATHER",
    correta: "Clima / Tempo",
    opcoes: ["Relógio", "Clima / Tempo", "Estação", "Temperatura"],
    nivel: "Nível 2: Intermediário",
    dica: "'Weather' refere-se ao clima ou tempo atmosférico (chuva, sol)."
  },
  {
    ingles: "ALWAYS",
    correta: "Sempre",
    opcoes: ["Nunca", "Às vezes", "Sempre", "Raramente"],
    nivel: "Nível 2: Intermediário",
    dica: "'Always' significa sempre."
  },
  {
    ingles: "BRIDGE",
    correta: "Ponte",
    opcoes: ["Ponte", "Estrada", "Túnel", "Rio"],
    nivel: "Nível 2: Intermediário",
    dica: "'Bridge' significa ponte."
  },

  // Nível 3: Desafio (falsos cognatos e palavras mais avançadas)
  {
    ingles: "LIBRARY",
    correta: "Biblioteca",
    opcoes: ["Livraria", "Biblioteca", "Laboratório", "Papelaria"],
    nivel: "Nível 3: Desafio",
    dica: "Cuidado! 'Library' é biblioteca (livraria se diz 'bookstore')."
  },
  {
    ingles: "ACTUALLY",
    correta: "Na verdade",
    opcoes: ["Atualmente", "Agora", "Na verdade", "Certamente"],
    nivel: "Nível 3: Desafio",
    dica: "Falso cognato! 'Actually' significa 'na verdade' (atualmente é 'currently')."
  },
  {
    ingles: "KNOWLEDGE",
    correta: "Conhecimento",
    opcoes: ["Sabedoria", "Conhecimento", "Inteligência", "Memória"],
    nivel: "Nível 3: Desafio",
    dica: "'Knowledge' vem do verbo 'know' (saber) e significa conhecimento."
  },
  {
    ingles: "PUSH",
    correta: "Empurrar",
    opcoes: ["Puxar", "Empurrar", "Segurar", "Apertar"],
    nivel: "Nível 3: Desafio",
    dica: "Atenção nas portas! 'Push' significa empurrar (puxar é 'pull')."
  },
  {
    ingles: "JOURNEY",
    correta: "Jornada / Viagem",
    opcoes: ["Jornal", "Dia", "Jornada / Viagem", "Trabalho"],
    nivel: "Nível 3: Desafio",
    dica: "'Journey' significa jornada ou trajeto de viagem."
  },
  {
    ingles: "ACHIEVE",
    correta: "Alcançar / Conquistar",
    opcoes: ["Ajudar", "Começar", "Alcançar / Conquistar", "Tentar"],
    nivel: "Nível 3: Desafio",
    dica: "'Achieve' significa alcançar ou conquistar um objetivo."
  }
];

// Variáveis de estado do jogo
let indiceAtual = 0;
let acertos = 0;
let chances = 5;
let tempoInicio = 0;
let rodadaRespondida = false;

// Referências aos elementos da tela
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const indicadorRodada = document.getElementById("indicador-rodada");
const indicadorPontos = document.getElementById("indicador-pontos");
const indicadorVidas = document.getElementById("indicador-vidas");

const palavraAtualEl = document.getElementById("palavra-atual");
const nivelDificuldadeEl = document.getElementById("nivel-dificuldade");
const gradeAlvosEl = document.getElementById("grade-alvos");

const caixaFeedback = document.getElementById("caixa-feedback");
const textoFeedback = document.getElementById("texto-feedback");
const btnProxima = document.getElementById("btn-proxima");

const btnIniciar = document.getElementById("btn-iniciar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnTema = document.getElementById("btn-tema");

// Função para embaralhar as opções de resposta
function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Alternar entre as telas do jogo
function mostrarTela(telaParaMostrar) {
  telaInicio.classList.remove("ativa");
  telaJogo.classList.remove("ativa");
  telaFim.classList.remove("ativa");
  telaParaMostrar.classList.add("ativa");
  notificarAlturaPortal();
}

// Atualizar cabeçalho com rodada, acertos e corações
function atualizarPlacar() {
  const numeroExibicao = Math.min(indiceAtual + 1, listaPalavras.length);
  indicadorRodada.textContent = `Palavra ${numeroExibicao} / ${listaPalavras.length}`; indicadorPontos.textContent = `Acertos: ${acertos}`;
  indicadorVidas.textContent = "❤️".repeat(chances) + "🖤".repeat(5 - chances);
}

// Começar ou reiniciar o jogo
function iniciarJogo() {
  indiceAtual = 0;
  acertos = 0;
  chances = 5;
  tempoInicio = Date.now();
  atualizarPlacar();
  mostrarTela(telaJogo);
  carregarRodada();
}

// Montar a rodada atual na tela
function carregarRodada() {
  rodadaRespondida = false;
  const item = listaPalavras[indiceAtual];

  palavraAtualEl.textContent = item.ingles;
  nivelDificuldadeEl.textContent = item.nivel;

  // Limpar feedback anterior
  caixaFeedback.className = "caixa-feedback";
  textoFeedback.textContent = "Clique no alvo com a tradução correta.";
  btnProxima.classList.add("oculto");

  // Criar botões dos alvos embaralhados
  gradeAlvosEl.innerHTML = "";
  const opcoesEmbaralhadas = embaralhar(item.opcoes);

  opcoesEmbaralhadas.forEach((opcao) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-alvo";
    botao.textContent = opcao;
    botao.addEventListener("click", () => verificarResposta(botao, opcao, item));
    gradeAlvosEl.appendChild(botao);
  });

  atualizarPlacar();
  notificarAlturaPortal();
}

// Verificar se o jogador acertou ou errou o alvo
function verificarResposta(botaoClicado, escolha, item) {
  if (rodadaRespondida) return;
  rodadaRespondida = true;

  const todosBotoes = gradeAlvosEl.querySelectorAll(".btn-alvo");
  todosBotoes.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === item.correta) {
      btn.classList.add("correto");
    }
  });

  if (escolha === item.correta) {
    acertos++;
    caixaFeedback.classList.add("acerto");
    textoFeedback.textContent = `Alvo