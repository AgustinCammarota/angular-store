import {inject, Injectable, signal} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, of, tap } from 'rxjs';

import { Product } from '../interfaces';
import { environment } from "../../../../environments/environment";


@Injectable({
    providedIn: 'root'
})
export class ProductService {

    private readonly URL = `${environment.apiUrl}/products`;
    private http = inject(HttpClient);
    private _product = signal<Product | null>(null);
    private _products = signal<Product[]>([]);
    private _filterProducts = signal<Product[]>([]);

    get products(): Product[] {
        return this._products();
    }

    get filterProducts(): Product[] {
        return this._filterProducts();
    }

    get product(): Product | null {
        return this._product();
    }

    getProducts(): void {
        if (this._products().length) return;

        this.http.get<Product[]>(this.URL).pipe(
            catchError(() => of([])),
            tap(console.log)
        ).subscribe(products => {
            this._products.set(products);
            this._filterProducts.set(products);
        });
    }

    getProduct(id: string): void {
        this.http.get<Product>(`${this.URL}/${id}`)
            .pipe(
                catchError(() => of(null)),
                tap(console.log)
            ).subscribe(this._product.set)
    }

    filterProductsFromCategory(category: string) {
        this._filterProducts.set(this._products().filter(value => value.category.name === category));
    }

    resetFilterProducts() {
        this._filterProducts.set(this._products());
    }
}
