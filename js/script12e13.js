// 12 e 13. Funcionários e Gerente

// 12 e 13. Funcionários e Gerente

class Funcionario {

    constructor(nome, salario) {

        this.nome = nome;

        this.salario = salario;

    }

}

class Gerente extends Funcionario {

    constructor(nome, salario, departamento) {

        super(nome, salario); // Chama o construtor do pai

        this.departamento = departamento;

    }

}

console.log(new Gerente("Alice", 5000, "Vendas"));
console.log(new Funcionario("Bob", 3000));