import {Component, inject} from '@angular/core';
import {Router, RouterLink} from '@angular/router';

@Component({
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.css'
})
export class NotFoundComponent {

  router = inject(Router);

  navigateHome() {
    this.router.navigate(['/products-list']);
  }
}
