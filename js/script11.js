class Animal {
  emitirSom() {
    return "Som genérico";
  }
}

class Cachorro extends Animal {
  emitirSom() {
    return "Latido";
  }
}

console.log(new Animal().emitirSom()); // Som genérico
console.log(new Cachorro().emitirSom()); // Latido