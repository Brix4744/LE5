import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ListPosts } from './components/list-posts/list-posts';

import { HttpClientModule } from '@angular/common/http';
import { PostDetail } from './components/post-detail/post-detail';
import { LoginPage } from './components/login-page/login-page';
import { FormsModule } from '@angular/forms';
import { RegisterPage } from './components/register-page/register-page';

@NgModule({
  declarations: [App, ListPosts, PostDetail, LoginPage, RegisterPage],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
