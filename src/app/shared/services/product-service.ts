import { Service } from '@angular/core';
import { Product } from '../models/product';

@Service()
export class ProductService {
    products: Product[] = [];

    constructor() {
        this.products = [
            new Product("Coffee", 5.9, "assets/coffee.jpg", 'coffee'),
            new Product("Rainbow Shake", 7.2, "assets/rainbow.jpg", 'shake'),
            new Product("Taco", 4.5, "assets/taco.jpg", 'taco'),
            new Product("Sandwich", 6.5, "assets/sandwich.jpg", 'sandwich')
        ];
    }

    getProducts() {
        return this.products;
    }

    delete(p: Product) {
        const index = this.products.findIndex(item => item.id == p.id);
        if (index >= 0) {
            this.products.splice(index, 1);
        }
    }

    getProductById(id: string): Product | undefined {
        return this.products.find(item => item.id == id);
    }

    add(p: Product) {
        this.products.push(p);
    }

    update(p: Product) {
        const index = this.products.findIndex(item => item.id == p.id);
        if (index >= 0) {
            const prod = this.products[index];
            // Update all the fields except for id and image 
            prod.name = p.name;
            prod.price = p.price;
        }
    }
}
