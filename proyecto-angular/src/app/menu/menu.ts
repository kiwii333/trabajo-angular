import { Component } from '@angular/core';
import { IDish } from '../interfaces/i-dish';
import { Observable } from 'rxjs';
import { DishesService } from '../services/dishes-service';


@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  dishes: IDish[] = [
    {
      id: 1,
      name: 'Ensalada de Tomate',
      description: 'Ensalada de tomate con aceite de oliva virgen extra',
      price: 5.50,
      category: 'entrantes',
      image: 'https://picsum.photos/200/300',
      enabled: true
    },
    {
      id: 2,
      name: 'Ensalada de alcaparras',
      description: 'Muy rica muy deliciosa',
      price: 6.50,
      category: 'entrantes',
      image: 'https://picsum.photos/200/300',
      enabled: true
    }

    
    
  ]

  



  
}