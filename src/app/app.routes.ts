import { Routes } from '@angular/router';
import { HomeComponent } from '@shared/layout/home/home.component';

export const routes: Routes = [
    {
      path: '',
      title: 'Home',
      component: HomeComponent,
      children: [
          {
              path: 'products-list',
              loadComponent: () => import('@product/pages/list/list.component').then(m => m.ListComponent)
          },
          {
              path: 'product/:id',
              loadComponent: () => import('@product/pages/detail/product-detail/product-detail.component').then(m => m.ProductDetailComponent)
          },
          {
              path: 'about',
              loadComponent: () => import('@info/pages/about/about.component').then(m => m.AboutComponent)
          },
          {
              path: '',
              redirectTo: '/products-list',
              pathMatch: 'full'
          }
      ]
    },
    {
        path: '**',
        loadComponent: () => import('@info/pages/not-found/not-found.component').then(m => m.NotFoundComponent)
    }
];
