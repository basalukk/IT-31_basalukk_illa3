import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-news-card',
  standalone: true,
  imports: [],
  templateUrl: './news-card.html',
  styleUrl: './news-card.css'
})
export class NewsCard {
  @Input() title!: string;
  @Input() author!: string;

  @Output() newsRead = new EventEmitter<string>();

  onRead(): void {
    this.newsRead.emit(this.title);
  }
}