class Humano {
    constructor(nome, idade){
        this.nome = nome,
        this.idade = idade
    }

    falar(){
        console.log(`olá meu nome é ${this.nome}`);
    }

    contar_ate_tres(){
        console.log("1 2 3");
    }

}

export class Programador extends Humano{
    programar(){
        console.log("Programando");
    }
}
const pessoinha = new Humano("Renato", 40);

pessoinha.contar_ate_tres()

pessoinha.falar()