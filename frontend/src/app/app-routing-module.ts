import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListPosts } from './components/list-posts/list-posts';
import { PostDetail } from './components/post-detail/post-detail';
import { LoginPage } from './components/login-page/login-page';
import { RegisterPage } from './components/register-page/register-page';

const routes: Routes = [
  {path: '', component: ListPosts},
  {path: 'posts/:id', component: PostDetail},
  {path: 'login', component: LoginPage},
  {path: 'register', component: RegisterPage},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }