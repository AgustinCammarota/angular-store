import {Component, EventEmitter, Input, Output} from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Product } from '@shared/interfaces';
import { ReversePipe } from '@shared/pipes/reverse.pipe';
import { TimeAgoPipe } from '@shared/pipes/time-ago.pipe';

@Component({
  selector: 'app-product-component',
  standalone: true,
  imports: [
    DatePipe,
    CurrencyPipe,
    ReversePipe,
    TimeAgoPipe,
    RouterLink
  ],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {

  @Input({ required: true }) product!: Product;
  @Output() addToCard = new EventEmitter<Product>();

  addToCartHandler(): void {
    this.addToCard.emit(this.product);
  }
}
