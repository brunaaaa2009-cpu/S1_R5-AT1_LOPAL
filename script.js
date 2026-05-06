let numero = Number(prompt("Digite um número para ver a tabuada:"));
let mensagem
// prompt -> aparece uma caixa de texto na tela para o usuário escrever
// -> serve para declarar a variavel como número

for (let i = 1; i <= 10; i++) {
    mensagem += ` ${numero} x ${i} = ${numero * i} |`

}
alert(mensagem);
// alert -> mostra na tela uma mensagem
//git