// 15. Veículos 

class Veiculo {
    mover() { return "O veículo está em movimento."; }
}
class Carro extends Veiculo {
    mover() { return "O carro está rodando na estrada 🚗."; }
}
class Aviao extends Veiculo {
    mover() { return "O avião está voando no céu ✈️."; }
}

const meuCarro = new Carro();
const meuAviao = new Aviao();
console.log(meuCarro.mover());
console.log(meuAviao.mover());