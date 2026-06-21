import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { TokenStorage } from '../../services/token-storage';

@Component({
  selector: 'app-login-page',
  standalone: false,
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage implements OnInit {
  form: any = {
    username: null,
    password: null
  }

  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private tokenStorage: TokenStorage,
    private http: HttpClient,
    private router: Router) { }

  ngOnInit(): void {
    if (this.tokenStorage.getToken()) {
      this.authService.isLoggedIn = true;
      this.router.navigate([this.authService.redirectUrl]);
    }
  }

  onSubmit() {
    const { username, password } = this.form;
    this.errorMessage = '';

    this.http.post("https://localhost:7177/api/Login/login",
      { username, password },
      { responseType: 'text' }
    ).subscribe({
      next: (token) => {
        this.tokenStorage.saveToken(token);
        this.router.navigate([this.authService.redirectUrl]);
        window.location.reload();
      },
      error: (err) => {
        console.error('Login failed:', err);
        this.errorMessage = 'Incorrect email or password. Please try again.';
      }
    });
  }
}