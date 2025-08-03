import {inject, Injectable, signal} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Category} from "@shared/interfaces";
import {catchError, tap, of} from "rxjs";
import {environment} from "../../../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private http = inject(HttpClient);
  private readonly API = `${environment.apiUrl}/categories`;
  private _categories = signal<Category[]>([]);

  get categories() {
    return this._categories();
  }

  getAll(): void {
    if (this._categories.length) return;

    this.http.get<Category[]>(this.API)
        .pipe(
            tap(console.log),
            catchError(() => of([]))
        )
        .subscribe(this._categories.set);
  }
}
