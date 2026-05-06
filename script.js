let numerosDigitados;
let soma = 0;
let quantidadeDeNumerosDigitados = 0;
let media
while (numerosDigitados != 0) {
    //while serve para fazer com que o comando continue sendo executado enquanto o número for diferente de 0 (nesse caso)
    numerosDigitados = Number(prompt("Digite um número"));
    soma = soma + numerosDigitados;
    quantidadeDeNumerosDigitados = quantidadeDeNumerosDigitados + 1;
    media = soma / quantidadeDeNumerosDigitados;
}
alert(`A soma dos números é ${soma} \na média dos números é ${media} \ne a quantidade de números digitados é ${quantidadeDeNumerosDigitados}`);
// /n serve para quebra de linha