import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Service()
export class AuthService {
  private http = inject(HttpClient);

  isLoggedIn: boolean = false;
  public redirectUrl: string = "";

  login(username: string, password: string) {
    return this.http.post<string>("https://localhost:7177/api/Login/login", {username, password});
  }
}