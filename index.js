
class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  
  obterAtaque() {
    switch (this.tipo.toLowerCase()) {
      case 'mago':
        return 'magia';
      case 'guerreiro':
        return 'espada';
      case 'monge':
        return 'artes marciais';
      case 'ninja':
        return 'shuriken';
      default:
        return 'um ataque desconhecido';
    }
  }

  
  atacar() {
    const ataque = this.obterAtaque();
    console.log(`O ${this.tipo} atacou usando ${ataque}`);
  }
}


function iniciarBatalha() {
  const herois = [
    new Heroi('Arthas', 30, 'guerreiro'),
    new Heroi('Merlin', 150, 'mago'),
    new Heroi('Lee', 40, 'monge'),
    new Heroi('Hanzo', 28, 'ninja')
  ];

  
  for (let i = 0; i < herois.length; i++) {
    herois[i].atacar();
  }
}


iniciarBatalha();