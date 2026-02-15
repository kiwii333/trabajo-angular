import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'; 
import { IDish } from '../interfaces/i-dish';

@Injectable({
  providedIn: 'root',
})
export class DishesService {
  

  constructor(private http: HttpClient) {}

  addDishes(dish: IDish): Observable<IDish[]> {
    return this.http.post<IDish[]>('http://localhost:3000/dishes', dish);
  }

  getDishes(): Observable<IDish[]> {
    return this.http.get<IDish[]>('http://localhost:3000/dishes');
  }

  deleteDishes(dishId: number): Observable<void> {
    return this.http.delete<void>(`http://localhost:3000/dishes/${dishId}`);
  }
  
  editDishes(dish: IDish): Observable<IDish> {
    return this.http.put<IDish>(`http://localhost:3000/dishes/${dish.id}`, dish);
  }

  enableDishes(dishId: number): Observable<IDish> {
    return this.http.patch<IDish>(`http://localhost:3000/dishes/${dishId}/enable`, {});
  }
  
  disableDishes(dishId: number): Observable<IDish> {
    return this.http.patch<IDish>(`http://localhost:3000/dishes/${dishId}/disable`, {});
  }
}
