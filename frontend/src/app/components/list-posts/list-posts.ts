import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Post } from '../../models/post.model';
import { TokenStorage } from '../../services/token-storage';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-list-posts',
  standalone: false,
  templateUrl: './list-posts.html',
  styleUrl: './list-posts.css',
})
export class ListPosts implements OnInit {

  posts = signal<Post[]>([]);
  isLoggedIn: boolean = false;

  constructor(
    private http: HttpClient,
    private tokenStorage: TokenStorage,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.isLoggedIn = !!this.tokenStorage.getToken();
    this.initData();
  }

  initData(): void {
    this.http.get<Post[]>('https://localhost:7177/api/post')
    .subscribe({
      next: (data: Post[]) => {
        this.posts.set(data);
        console.log(this.posts());
      }
    })
  }

  logout(): void {
    this.tokenStorage.signOut();
    this.authService.isLoggedIn = false;
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }

}