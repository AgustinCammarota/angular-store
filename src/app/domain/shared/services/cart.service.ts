import { computed, effect, Injectable, signal } from '@angular/core';
import { Product } from "../interfaces";

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private _cards = signal<Product[]>([]);
  private _totals = computed(() => {
    return this._cards().reduce((total, product) => total + product.price, 0);
  });

  constructor() {
    this._validateCardsStorage();
    effect(() => {
      const cards = this._cards();
      localStorage.setItem('carts', JSON.stringify(cards || []));
    });
  }

  get cards() {
    return this._cards();
  }

  get totals() {
    return this._totals();
  }

  get totalCards() {
    return this._cards().length;
  }

  private _validateCardsStorage() {
    const cards = localStorage.getItem('carts');
    if (cards) {
      this._cards.set(JSON.parse(cards));
    }
  }

  addToCart(product: Product) {
    if (!this._cards().includes(product)) {
      this._cards.update(values => [product, ...values]);
    }
  }

  deleteCardProduct(deleteCard: Product) {
    this._cards.update(values => {
      return values.filter(card => card.id !== deleteCard.id);
    });
  }
}
