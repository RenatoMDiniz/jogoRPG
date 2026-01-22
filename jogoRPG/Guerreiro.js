const Personagem = require('./Personagem'); 

class Guerreiro extends Personagem { //classe chamada Guerreiro que herda de Personagem.
    constructor(nome) {
        super(nome, 120, 15); // mais vida e menos ataque que o Mago tem (80, 25)
    }

    gritoDeGuerra() {
        console.log(`${this.nome}: Pela honra e pela espada Excalibur!`); // método imprime uma frase no console
    }
}

module.exports = Guerreiro;
