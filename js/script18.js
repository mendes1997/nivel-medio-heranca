// 18. Escola

class Usuario {

    constructor(nome) { this.nome = nome; }

}

class Professor extends Usuario {

    lancarNota() { return "Nota lançada no sistema"; }

}

class Aluno extends Usuario {

    entregarTrabalho() { return "Trabalho entregue"; }

}

console.log(new Professor("Dr. Smith").lancarNota());
console.log(new Aluno("João").entregarTrabalho());
