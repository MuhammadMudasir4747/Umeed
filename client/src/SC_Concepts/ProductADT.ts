//Abstraction

//This defines what a product is in your system
// hiding internal details (id, price, quantity)
//Other parts of the app only use methods, not raw data

//coz
//products can come from different and local vendors as well and categories
//We can change product storage later
//Frontend and backend stay loosely coupled
//Business logic does not break


export interface Product {
  getId(): string;
  getTitle(): string;
  getPrice(): number;
  getCategory(): string;
  isAvailable(): boolean;
}

export class ProductImpl implements Product {
  private id: string;
  private title: string;
  private price: number;
  private category: string;
  private quantity: number;

  constructor(id: string, title: string, price: number, category: string, quantity: number) {
    this.id = id;
    this.title = title;
    this.price = price;
    this.category = category;
    this.quantity = quantity;
  }

  getId() {
    return this.id;
  }

  getTitle() {
    return this.title;
  }

  getPrice() {
    return this.price;
  }

  getCategory() {
    return this.category;
  }

  isAvailable() {
    return this.quantity > 0;
  }
}
