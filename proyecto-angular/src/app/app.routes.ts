import { Routes } from '@angular/router';
import { Admin } from './admin/admin';
import { Login } from './login/login';  
import { Home } from './home/home';
import { Menu } from './menu/menu';

export const routes: Routes = [
    {path: 'home', component: Home},
    {path: 'admin', component: Admin},
    {path: 'login', component: Login},
    {path: 'menu', component: Menu},
];
