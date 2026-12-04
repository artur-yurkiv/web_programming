import { Product } from "./models/product.js";
import { Customer } from "./models/customer.js";
import { Order } from "./models/order.js";

const laptop = new Product("Ноутбук", 28500, "Електроніка");
const mouse = new Product("Бездротова миша", 950, "Аксесуари");
const book = new Product("Книга з JavaScript", 780, "Книги");

const customer = new Customer("Максим Бондар");

const order1 = new Order([laptop, mouse]);
const order2 = new Order();
order2.addProduct(book);

customer.addOrder(order1);
customer.addOrder(order2);

console.log(customer.getInfo());
console.log("Замовлення покупця:");
customer.getOrders().forEach((order, index) => {
  console.log(`  #${index + 1}: ${order.getSummary()}`);
});