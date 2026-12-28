import { Component, signal } from '@angular/core';
import {Song} from '../../core/models/song';
import {Songservice} from '../../core/services/songservice';
import {Playerservice} from "../../core/services/playerservice";
import {Player} from "../../layout/player/player";

@Component({
  imports: [Player],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  readonly songs = signal<Song[]>([]);

  constructor(
    private songService: Songservice,
    private playerService: Playerservice,
  ) {}

  ngOnInit(): void {
    this.songService.getSongs().subscribe({
      next: (jsonResponse) => {
        console.log(jsonResponse);
        this.songs.set(jsonResponse);
      },
      error: (error) => {
        console.error('Error fetching songs:', error);
      },
    });
  }

  playSong(song: Song): void {
    this.playerService.playSong(song, this.songs());
    //WHY THIS.SONGS HERE?
    // Becoz we pass the song and the entire array of songs because we need to have the previous and the next song as well
  }
}
