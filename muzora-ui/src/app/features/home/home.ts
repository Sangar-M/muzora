import { Component, signal } from '@angular/core';
import {Song} from '../../core/models/song';
import {Songservice} from '../../core/services/songservice';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  readonly songs = signal<Song[]>([]);

  constructor(private songService: Songservice) {}

  ngOnInit():void {
    this.songService.getSongs().subscribe({
      next: (jsonResponse) => {
        console.log(jsonResponse);
        this.songs.set(jsonResponse);
      },
      error: (error) => {
        console.error('Error fetching songs:', error);
      }
    })
  }
}
