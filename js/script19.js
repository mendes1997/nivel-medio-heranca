// 19. Loja Virtual 

class ItemPedido {
    constructor(nome, quantidade, preco) {
        this.nome = nome;
        this.quantidade = quantidade;
        this.preco = preco;
    }

    calcularTotal() {
        return this.quantidade * this.preco;
    }
}

const pedidoTeclado = new ItemPedido("Teclado Mecânico", 2, 250.00);
console.log(`Total do pedido: R$${pedidoTeclado.calcularTotal()}`);