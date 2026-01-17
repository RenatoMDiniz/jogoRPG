const Personagem = require('./Personagem');

class Guerreiro extends Personagem {
    constructor(nome) {
        super(nome, 120, 15); // mais vida, menos ataque
    }

    gritoDeGuerra() {
        console.log(`${this.nome}: Pela honra e pela espada!`);
    }
}

module.exports = Guerreiro;
