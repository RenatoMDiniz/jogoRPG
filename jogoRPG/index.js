const Guerreiro = require('./Guerreiro');
const Mago = require('./Mago');

const guerreiro = new Guerreiro('Arthur'); // cria o personagem Guerreiro
const mago = new Mago('Merlin'); // cria o personagem Mago


// laço for para mostrar mensagens de preparação da batalha (FOR)
console.log('Preparando a batalha...');
for (let i = 1; i <= 5; i++) {
    console.log(`Preparação ${i}...`);
}

console.log('\nA batalha começou!\n');

guerreiro.gritoDeGuerra();
mago.conjurarMagia();

// Lógica da luta (WHILE)
while (guerreiro.estaVivo() && mago.estaVivo()) {
    guerreiro.atacar(mago);

    if (!mago.estaVivo()) {
        break;
    }

    mago.atacar(guerreiro);
}

// Resultado final (IF / ELSE)
console.log('\nResultado da batalha:');

if (guerreiro.estaVivo()) {
    console.log(`${guerreiro.nome} venceu a batalha!`);
} else {
    console.log(`${mago.nome} venceu a batalha!`);
}
