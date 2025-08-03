import {Component, inject, signal} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CardComponent } from '@shared/components/card/card.component';
import { CartService } from "@shared/services/cart.service";

@Component({
  selector: 'app-header-component',
  standalone: true,
  imports: [
    CardComponent,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  isSideMenuVisible = signal<boolean>(false);
  private cartService = inject(CartService);


  get totalCards() {
    return this.cartService.totalCards;
  }


  changeSideMenuState() {
    this.isSideMenuVisible.update(value => !value);
  }
}
