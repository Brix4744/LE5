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
  filteredPosts = signal<Post[]>([]);
  isLoggedIn: boolean = false;
  searchTerm: string = '';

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
        this.filteredPosts.set(data);
        console.log(this.posts());
      }
    })
  }

  onSearch(term: string): void {
    const q = term.toLowerCase().trim();
    if (!q) {
      this.filteredPosts.set(this.posts());
      return;
    }
    this.filteredPosts.set(
      this.posts().filter(p =>
        p.title.toLowerCase().includes(q) ||
        `${p.firstName} ${p.lastName}`.toLowerCase().includes(q)
      )
    );
  }

  // Fixed rotating set of stock photos. Same post id always gets the same image.
private coverImages: string[] = [
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=300&fit=crop', // desk/writing
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=300&fit=crop', // laptop code
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=300&fit=crop', // team discussion
  'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=300&fit=crop', // notebook flatlay
  'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=300&fit=crop', // reading
  'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=300&fit=crop'  // coffee + laptop
];

coverImage(id: number): string {
  return this.coverImages[Math.abs(id) % this.coverImages.length];
}

  goToNewPost(): void {
    this.router.navigate(['/posts/new']);
  }

  logout(): void {
    this.tokenStorage.signOut();
    this.authService.isLoggedIn = false;
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }

}