import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { UsersService } from '../services/users-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-nav',
  imports: [RouterLink, FormsModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  constructor(private usersService: UsersService) {}
}
