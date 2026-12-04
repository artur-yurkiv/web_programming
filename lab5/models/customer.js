import { User } from "./user.js";

export class Customer extends User {
  constructor(name, orders = []) {
    super(name);
    this.orders = orders;
  }

  addOrder(order) {
    this.orders.push(order);
  }

  getOrders() {
    return this.orders;
  }
}