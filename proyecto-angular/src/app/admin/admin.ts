import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { DishesService } from '../services/dishes-service';
import { IDish } from '../interfaces/i-dish';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-admin',
  imports: [FormsModule, CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
addDishes() {
throw new Error('Method not implemented.');
}
getDishes() {throw new Error('Method not implemented.'); }

  

  newDish: IDish = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    enabled: true
  };

  dishes$: Observable<IDish[]>;
  
  isGrayscale = false;
  isLargeText = false;

  constructor(private dishesService: DishesService) {
    this.dishes$ = this.dishesService.getDishes();
    this.dishes$.subscribe(dishes => {console.log(dishes); });
  }

  onLogin(){
    this.dishesService.addDishes(this.newDish).subscribe(dishes => {
    this.dishes$ = this.dishesService.getDishes();
    this.newDish = {
      id: 0,
      name: '',
      description: '',
      price: 0,
      category: '',
      image: '',
      enabled: true
    };
  });
  }

  deleteDish(dishId: number) {
    this.dishesService.deleteDishes(dishId).subscribe(() => {
      this.dishes$ = this.dishesService.getDishes();
    });
  }

  editDish(dish: IDish) {
    this.dishesService.editDishes(dish).subscribe(() => {
      this.dishes$ = this.dishesService.getDishes();
    });
  }

  enableDish(dishId: number) {
    this.dishesService.enableDishes(dishId).subscribe(() => {
      this.dishes$ = this.dishesService.getDishes();
    });
  }

  disableDish(dishId: number) {
    this.dishesService.disableDishes(dishId).subscribe(() => {
      this.dishes$ = this.dishesService.getDishes();
    });
  }

  
}
