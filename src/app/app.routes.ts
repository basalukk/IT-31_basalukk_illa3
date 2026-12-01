import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Movies } from './pages/movies/movies';
import { MovieDetail } from './pages/movie-detail/movie-detail';
import { AddItem } from './pages/add-item/add-item';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'items',
    component: Movies
  },
  {
    path: 'add-item',
    component: AddItem
  },
  {
    path: 'item/:id',
    component: MovieDetail
  }
];