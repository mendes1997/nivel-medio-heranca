// 14 e 16. Sistema Bancário e Validação

class Conta {

    constructor(saldo) { this.saldo = saldo; }

    depositar(valor) { this.saldo += valor; }

    sacar(valor) {

        if (valor <= this.saldo) {

            this.saldo -= valor;

        } else {

            console.log("Saldo insuficiente");

        }

    }

}

class ContaPoupanca extends Conta {

    aplicarJuros() { this.saldo *= 1.05; }

}

const conta = new ContaPoupanca(200);
conta.sacar(50);
conta.aplicarJuros();
console.log(`Saldo: R$${conta.saldo}`);