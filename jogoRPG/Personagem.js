class Personagem {
    constructor(nome, vida, ataque) { //três atributos: nome, vida e ataque.
        this.nome = nome;
        this.vida = vida;
        this.ataque = ataque;
    }

    atacar(alvo) { //métodos para atacar
        console.log(`${this.nome} ataca ${alvo.nome} causando ${this.ataque} de dano.`);
        alvo.receberDano(this.ataque);
    }

    receberDano(dano) { //métodos para receber danos
        this.vida -= dano;
        if (this.vida < 0) {
            this.vida = 0;
        }
        console.log(`${this.nome} agora tem ${this.vida} de vida.`);
    }

    estaVivo() { // verifica se o personagem ainda está vivo.
        return this.vida > 0;
    }
}

module.exports = Personagem;
