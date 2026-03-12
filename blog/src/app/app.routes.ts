import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ArticlesListing } from './pages/articles-listing/articles-listing';
import { ArticleView } from './pages/article-view/article-view';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { ForgotPassword } from './pages/forgot-password/forgot-password';
import { Profile } from './pages/profile/profile';
import { Dashboard } from './pages/dashboard/dashboard';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'articles', component: ArticlesListing },
  { path: 'articles/:slug', component: ArticleView },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'forgot-password', component: ForgotPassword },
  { path: 'profile', component: Profile, canActivate: [authGuard] },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
];
