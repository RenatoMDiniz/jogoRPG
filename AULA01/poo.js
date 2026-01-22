export class Pessoa {
    constructor(nome, idade){
        this.nome = nome;
        this.idade = idade;
    }

    falar(){
    console.log("Olá eu sou um ser humano!")
}
}

export class Programador extends Pessoa{
    constructor(nome, idade, stack, salario){
        super(nome, idade)
        this.stack = stack;
        this.salario = salario;

    }
    programar(){
        console.log("Programando de Boa!")
    }
}

