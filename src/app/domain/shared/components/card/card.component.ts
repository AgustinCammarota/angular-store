import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {SlicePipe} from "@angular/common";
import {CartService} from "@shared/services/cart.service";
import {Product} from "@shared/interfaces";
@Component({
  selector: 'app-card-component',
  standalone: true,
  imports: [
    SlicePipe
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {

  @Input({required: true}) isVisible!: boolean;
  @Output() closeCard = new EventEmitter<boolean>();
  private cartService = inject(CartService);

  get cards(): Product[] {
    return this.cartService.cards;
  }

  get totals(): number {
    return this.cartService.totals;
  }

  onCloseCard(): void {
    this.closeCard.emit(false);
  }

  deleteProduct(product: Product) {
    this.cartService.deleteCardProduct(product);
  }
}
