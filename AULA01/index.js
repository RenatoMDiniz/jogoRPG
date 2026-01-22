//1.Crie três variáveis chamadas nome, idade e ativo. nome deve ser uma string, idade um number
let nome = "Renato";
let idade = 25;
let ativo = true;

console.log(nome, idade, ativo);

//2.Declare variáveis contendo os valores: string vazia, zero, null e undefined. Use typeof para printar os tipos

let strVazia = "";
let zero = 0;
let valorNull = null;
let valornaoDefinido = undefined

console.log(typeof strVazia);
console.log(typeof zero);
console.log(typeof valorNull);
console.log(typeof valornaoDefinido);

//3.Receba o valor '50' como string e converta para number. Depois tente converter 'abc' e observe o resultado
let valorString = "50";
let numeroConvertido = Number(valorString);

console.log(numeroConvertido);
console.log(typeof numeroConvertido);

let valorInvalido = "abc";
let resultado = Number(valorInvalido);

console.log(resultado);

//4. Crie duas variáveis numéricas e execute soma, subtração, multiplicação e divisão.

let a = 10;
let b = 5;

console.log("Soma:", a + b);
console.log("Subtração:", a - b);
console.log("Multiplicação:", a * b);
console.log("Divisão:", a / b);

//5. Crie expressões usando &&, || e ! com valores booleanos e não booleanos.

console.log(true && false);     // falso
console.log(true || false);     // Verdadeiro
console.log(!true);             // Falso

console.log(1 && "JS");         // "JS"
console.log(0 || "Node");       // "Node"
console.log(!0);                // verdadeiro


//6. Crie uma variável idade e use if/else para verificar se é maior de idade.

let MinhaIdade = 17;

if (MinhaIdade >= 18) {
    console.log("Sou Maior de idade");
} else {
    console.log("Sou Menor de idade");
}

//7. Reescreva o exercício anterior usando operador ternário.

let idadeTernaria = 17;
console.log((idadeTernaria >= 18) ? "Sim é maior" : "não, não é maior");

(idadeTernaria >= 18) ? "Vai fazer isso" : "vai fazer isso se não"


//8. Crie uma variável diaSemana e use switch para exibir uma mensagem diferente.

let diaSemana = 1;

switch (diaSemana) {
    case 1:
        console.log("Segunda-feira");
        break;
    case 2:
        console.log("Terça-feira");
        break;
    case 3:
        console.log("Quarta-feira");
        break;
    case 4:
        console.log("Quinta-feira");
        break;
    case 5:
        console.log("Sexta-feira");
        break;
    case 6:
        console.log("Sábado");
        break;
    case 7:
        console.log("Domingo");
        break;
    default:
        console.log("Hoje é Feriado");
}

//9.Use um for para imprimir números de 1 a 10 e um while para fazer o mesmo.

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

let contador = 1;
while (contador <= 10) {
    console.log(contador);
    contador++;
}

//10.Dentro de um loop, ignore números pares e pare a execução ao chegar no 7.

for (let i = 1; i <= 10; i++) {

    if (i % 2 === 0) {
        continue;
    }

    if (i === 7) {
        break;     
    }

    console.log(i);
}

//----------------------------------------------------------------------------------------------------------------


