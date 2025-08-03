import { Component, computed, inject, Input, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from "@angular/router";
import { pluck } from "rxjs";

import { CurrencyPipe } from "@angular/common";
import { ProductService } from "@shared/services/product.service";
import { Product } from "@shared/interfaces";
import { CartService } from "@shared/services/cart.service";
import { ZoomImageDirective } from "@shared/directives/zoom-image.directive";

@Component({
  standalone: true,
  imports: [
    CurrencyPipe,
    ZoomImageDirective
  ],
  providers: [
    ProductService
  ],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {

  @Input() set id(productId: string) {
    this.productService.getProduct(productId);
  }
  route = inject(ActivatedRoute);
  cover = computed<string>(() => {
    const defaultImage = this.product?.images[0] || '';
    const imageSelected = this.imageSelected();

    return imageSelected || defaultImage;
  });
  imageSelected = signal<string>('');
  private productService = inject<ProductService>(ProductService);
  private cartService = inject<CartService>(CartService);

  ngOnInit(): void {
    this.route.paramMap
        .pipe(
            pluck('params', 'id')
        )
        .subscribe(console.log)
  }

  get product(): Product | null {
    return this.productService.product;
  }

  addToCart() {
    if (this.product) this.cartService.addToCart(this.product);
  }

  selectImage(image: string) {
    this.imageSelected.set(image);
  }

}
