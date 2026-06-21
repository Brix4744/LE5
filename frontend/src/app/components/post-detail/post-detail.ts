import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-post-detail',
  standalone: false,
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.css',
})
export class PostDetail implements OnInit {

  private routeSub: Subscription = new Subscription();
  private id: number = 0;

  post = signal<Post | undefined>(undefined);

  // Same fixed image set/order as list-posts.ts, so a post's photo matches on both pages
  private coverImages: string[] = [
    'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&h=500&fit=crop',
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=500&fit=crop',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=500&fit=crop',
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&h=500&fit=crop',
    'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=500&fit=crop',
    'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&h=500&fit=crop'
  ];

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.routeSub = this.route.params.subscribe(params => {
      this.id = params['id'];
    })
    this.initData();
  }

  initData(): void {
    this.http.get<Post>("https://localhost:7177/api/post/" + this.id).subscribe({
      next: (data: Post) => {
        this.post.set(data);
        console.log(this.post());
      }
    }) 
  }

  coverImage(id: number): string {
    return this.coverImages[Math.abs(id) % this.coverImages.length];
  }

}