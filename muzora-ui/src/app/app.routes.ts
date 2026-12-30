import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Library } from './features/library/library';
import { Likedsongs } from './features/likedsongs/likedsongs';
import { Search } from './features/search/search';
import { Browse } from './features/browse/browse';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'browse', component: Browse },
  { path: 'library', component: Library },
  { path: 'likedsongs', component: Likedsongs },
  { path: 'search', component: Search },

  { path: '**', redirectTo: '/home' },
];
