// Banco de dados de dicas sustentáveis
const dicas = [
    "Evite plásticos de uso único. Leve sempre uma sacola retornável!",
    "Desligue os aparelhos eletrônicos da tomada quando não estiver usando. Eles consomem energia em modo standby.",
    "Reduza o tempo no banho. Cinco minutos são suficientes para uma higiene completa e economizam dezenas de litros.",
    "Troque suas lâmpadas incandescentes ou fluorescentes por lâmpadas de LED. Elas duram mais e gastam bem menos energia.",
    "Prefira alimentos sazonais e produzidos localmente. Isso reduz a pegada de carbono do transporte.",
    "Composte seus restos de alimentos orgânicos. Eles viram um excelente adubo para plantas!",
    "Antes de comprar algo novo, pergunte-se: 'Eu realmente preciso disso ou posso consertar/pegar emprestado?'"
];

// Seleção de elementos do DOM
const textoDica = document.getElementById("texto-dica");
const btnDica = document.getElementById("btn-dica");
const formContato = document.getElementById("form-contato");

// Função para gerar uma dica aleatória
function gerarDica() {
    const indiceAleatorio = Math.floor(Math.random() * dicas.length);
    textoDica.textContent = dicas[indiceAleatorio];
}

// Ouvinte de evento para o botão de dicas
btnDica.addEventListener("click", gerarDica);

// Listener para o formulário de contato
formContato.addEventListener("submit", function(event) {
    event.preventDefault(); // Impede a página de recarregar
    
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    // Simulação de envio bem-sucedido
    alert(`Obrigado pelo interesse, ${nome}! Enviamos um e-mail de confirmação para ${email}.`);
    
    // Limpa o formulário
    formContato.reset();
});