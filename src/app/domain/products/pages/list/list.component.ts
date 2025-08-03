import {Component, inject, OnInit} from '@angular/core';
import { ProductComponent } from '@product/components/product/product.component';
import { Category, Product } from '@shared/interfaces';
import { ProductService } from '@shared/services/product.service';
import { CartService } from '@shared/services/cart.service';
import { CategoryService } from '@shared/services/category.service';

@Component({
  standalone: true,
  imports: [
    ProductComponent
  ],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent implements OnInit {

  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private categoryService = inject(CategoryService);

  ngOnInit(): void {
    this.productService.getProducts();
    this.categoryService.getAll();
  }

  get products(): Product[] {
    return this.productService.filterProducts;
  }

  get categories(): Category[] {
    return this.categoryService.categories;
  }

  addToCard(newProduct: Product) {
    this.cartService.addToCart(newProduct);
  }

  filterCategory(category: string): void {
    this.productService.filterProductsFromCategory(category);
  }

  resetFilterCategory(): void {
    this.productService.resetFilterProducts();
  }
}
