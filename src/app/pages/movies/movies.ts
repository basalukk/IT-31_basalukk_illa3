import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ItemService } from '../../services/item';

@Component({
  selector: 'app-movies',
  imports: [RouterLink],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies {
  private itemService = inject(ItemService);

  movies = this.itemService.getMovies();
}