import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-page',
  standalone: false,
  templateUrl: './register-page.html',
  styleUrl: './register-page.css',
})
export class RegisterPage implements OnInit {
  form: any = {
    username: null,
    password: null,
    firstName: null,
    lastName: null
  }

  errorMessage: string = '';

  constructor(private http: HttpClient,
    private route: Router) { }

  ngOnInit(): void {
  }

  onSubmit(): void {
    const {
      username, password, firstName, lastName
    } = this.form

    this.errorMessage = '';
    console.log(this.form);

    this.http.post("https://localhost:7177/api/Login/register", this.form, { responseType: 'text' }).subscribe({
      next: (data) => {
        this.route.navigate(['/login'])
      },
      error: (err) => {
        console.error('Registration failed:', err);
        this.errorMessage = 'Something went wrong creating your account. That username may already be taken.';
      }
    })
  }
}