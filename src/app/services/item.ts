import { Injectable, signal } from '@angular/core';

export interface Movie {
  id: number;
  title: string;
  genre: string;
  year: number;
  rating: number;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ItemService {

  private movies = signal<Movie[]>([
    {
      id: 1,
      title: 'Inception',
      genre: 'Фантастика',
      year: 2010,
      rating: 8.8,
      description: 'Команда спеціалістів використовує технологію проникнення у сни людей.'
    },
    {
      id: 2,
      title: 'Interstellar',
      genre: 'Фантастика',
      year: 2014,
      rating: 8.7,
      description: 'Група астронавтів вирушає у космос на пошуки нового дому для людства.'
    },
    {
      id: 3,
      title: 'The Dark Knight',
      genre: 'Бойовик',
      year: 2008,
      rating: 9.0,
      description: 'Бетмен протистоїть небезпечному злочинцю Джокеру.'
    }
  ]);

  getMovies() {
    return this.movies;
  }

  getMovieById(id: number) {
    return this.movies().find(movie => movie.id === id);
  }

  addMovie(movie: Omit<Movie, 'id'>) {
    const newMovie: Movie = {
      ...movie,
      id: Date.now()
    };

    this.movies.update(movies => [...movies, newMovie]);
  }
}