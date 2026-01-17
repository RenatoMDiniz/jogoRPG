const Personagem = require('./Personagem');

class Mago extends Personagem {
    constructor(nome) {
        super(nome, 80, 25); // menos vida, mais ataque
    }

    conjurarMagia() {
        console.log(`${this.nome}: Sinta o poder da minha magia!`);
    }
}

module.exports = Mago;
