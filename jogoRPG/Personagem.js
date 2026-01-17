class Personagem {
    constructor(nome, vida, ataque) {
        this.nome = nome;
        this.vida = vida;
        this.ataque = ataque;
    }

    atacar(alvo) {
        console.log(`${this.nome} ataca ${alvo.nome} causando ${this.ataque} de dano.`);
        alvo.receberDano(this.ataque);
    }

    receberDano(dano) {
        this.vida -= dano;
        if (this.vida < 0) {
            this.vida = 0;
        }
        console.log(`${this.nome} agora tem ${this.vida} de vida.`);
    }

    estaVivo() {
        return this.vida > 0;
    }
}

module.exports = Personagem;
