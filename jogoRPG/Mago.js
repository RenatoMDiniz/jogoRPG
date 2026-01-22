const Personagem = require('./Personagem');

class Mago extends Personagem { //classe chamada Mago que herda de Personagem
    constructor(nome) {
        super(nome, 80, 25); // menos vida e mais ataque que o Guerreiro tem (120 , 15)
    }

    conjurarMagia() {
        console.log(`${this.nome}: Sinta o poder da minha magia!`); // método que imprime uma frase relacionada a magia
    }
}

module.exports = Mago;
