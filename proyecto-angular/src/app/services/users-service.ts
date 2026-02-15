import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'; 
import { IUser } from '../interfaces/i-user';


@Injectable({
  providedIn: 'root',
})
export class UsersService {
  constructor(private http: HttpClient) {}

  login(username: string, password: string, role: 'chef' | 'user'): Observable<IUser> {
    return this.http.post<IUser>('http://localhost:3000/users', { username, password ,role});
  }

  getUsers(): Observable<IUser[]> {
    return this.http.get<IUser[]>('http://localhost:3000/users');
  }

  behaviorSubject() {
    return this.http.get<IUser[]>('http://localhost:3000/users');
  }
}
