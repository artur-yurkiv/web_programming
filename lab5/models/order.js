export class Order {
  constructor(products = []) {
    this.products = products;
    this.totalAmount = this.calculateTotal();
  }

  addProduct(product) {
    this.products.push(product);
    this.totalAmount = this.calculateTotal();
  }

  calculateTotal() {
    return this.products.reduce((sum, product) => sum + product.price, 0);
  }

  getSummary() {
    const items = this.products.map((p) => p.name).join(", ");
    return `Товари: [${items}] | Сума: ${this.totalAmount} грн`;
  }
}