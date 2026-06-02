// 20. Carro Elétrico (Herança e Reuso)

// 1. A classe base (Pai) que o exercício 20 precisa para existir
class Carro {
    mover() {
        return "O carro está rodando na estrada 🚗.";
    }
}

// 2. A resolução do Exercício 20 (Filho)
class CarroEletrico extends Carro {
    constructor(bateria) {
        // A regra de ouro do JavaScript: se usou 'extends', 
        // TEM que chamar o super() dentro do constructor antes de usar o 'this'.
        super();

        // Adicionando o atributo específico do carro elétrico
        this.bateria = bateria;
    }

    statusBateria() {
        return `A bateria está em ${this.bateria}%.`;
    }
}

// 3. Teste para você rodar e ver funcionando
const meuTesla = new CarroEletrico(100);

console.log(meuTesla.mover());         // Executa o método herdado do Carro
console.log(meuTesla.statusBateria()); // Executa o método do CarroEletrico