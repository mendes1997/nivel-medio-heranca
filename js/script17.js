// 17. Geometria (Polimorfismo)

class Forma {

    desenhar() { return "Desenhando forma..."; }

}

class Circulo extends Forma {

    desenhar() { return "Desenhando um círculo ◯"; }

}

console.log(new Forma().desenhar());
console.log(new Circulo().desenhar());
