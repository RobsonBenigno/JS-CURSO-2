// Seleciona o primeiro elemento <h1> do HTML e armazena na variável "titulo"
let titulo = document.querySelector('h1');

// Altera o conteúdo do elemento <h1> para o texto "Hora do Desafio"
titulo.innerHTML = 'Hora do Desafio';

// Função que, quando chamada, exibe uma mensagem no console
function exibirMensagemNoConsole() {
    console.log('O botão foi clicado!'); // Mostra a mensagem no console do navegador
}

// Função que, quando chamada, exibe um alerta na tela
function exibirAlerta() {
    alert('Eu amo Js'); // Mostra um alerta com a mensagem "Eu amo Js"
}

// Função que pede uma informação ao usuário e exibe uma mensagem personalizada
function exibirPrompt() {
    // Solicita ao usuário que digite o nome de uma cidade do Brasil
    let nomeDaCidade = prompt('Digite o nome de uma cidade do Brasil que você gosta muito:');
    // Exibe um alerta usando o valor digitado pelo usuário dentro de uma template string
    alert(`Estive em ${nomeDaCidade} e lembrei de você`);
}

// Função que soma dois números fornecidos pelo usuário
function somandoDoisNumeros() {
    // Solicita o primeiro número e converte a entrada para inteiro
    let primeiroNumero = parseInt(prompt('Digite o primeiro número'));
    // Solicita o segundo número e converte a entrada para inteiro
    let segundoNumero = parseInt(prompt('Digite o segundo número'));
    // Calcula a soma dos dois números
    let resultado = primeiroNumero + segundoNumero;
    // Exibe o resultado em um alerta usando template string
    alert(`${primeiroNumero} + ${segundoNumero} = ${resultado}`);
}
