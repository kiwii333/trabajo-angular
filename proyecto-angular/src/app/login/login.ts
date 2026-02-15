import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { UsersService } from '../services/users-service';
import { IUser } from '../interfaces/i-user';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  username: string = '';
  password: string = '';
  role: 'chef' | 'user' = 'chef'

  login$: Observable<IUser[]>;
  constructor(private usersService: UsersService) {
    this.login$ = this.usersService.getUsers();
    this.login$.subscribe(users => {console.log(users); });
  }

  login(username: string, password: string, role: 'chef' | 'user') {
    this.usersService.login(username, password, role).subscribe(user => {
      this.login$ = this.usersService.getUsers();
      
    })
  }
}
