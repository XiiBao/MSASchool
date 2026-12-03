import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../shared/services/product-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { positiveNumber } from '../shared/services/positiveNumber.validator';
import { Product } from '../shared/models/product';

@Component({
  selector: 'app-edit-product',
  templateUrl: './edit-product.page.html',
  styleUrls: ['./edit-product.page.scss'],
  standalone: false,
})
export class EditProductPage implements OnInit {
  editProductForm: FormGroup;
  categories: string[] | undefined;
  submitted: boolean = false;
  productId: string;

  //save the product and product image into the variable to be used in the html page
  product: Product | undefined;
  productImage: string | undefined;

  constructor(private route: ActivatedRoute, private router: Router, private productService: ProductService) {
    this.categories = ['Main', 'Beverage', 'Dessert'];
    this.editProductForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      price: new FormControl(0, [positiveNumber]),
      category: new FormControl('Main'),
      vegetarian: new FormControl(false)
    });

        //P4 - Page Navigation
    this.productId = this.route.snapshot.params['id'];
    //P5 - Services
    this.product = this.productService.getProductById(this.productId);
    this.productImage = this.product!.image;

  }
  ngOnInit() {

  }

  update() {
  this.submitted = true;

  if (this.editProductForm.valid) {

    const prod = new Product(
      this.editProductForm.value.name,
      this.editProductForm.value.price,
      "",
      this.productId
    );

    prod.category = this.editProductForm.value.category;
    prod.vegetarian = this.editProductForm.value.vegetarian;

    this.productService.update(prod);

    this.router.navigate(['tabs/tab2']);
  }
}
}