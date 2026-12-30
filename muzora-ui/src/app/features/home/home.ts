import { Component, signal } from '@angular/core';
import {Song} from '../../core/models/song';
import {Songservice} from '../../core/services/songservice';
import {Playerservice} from "../../core/services/playerservice";
import {Player} from "../../layout/player/player";
import { Sidebar } from '../../layout/sidebar/sidebar';
import { Router } from '@angular/router';
import {SongCard} from '../../core/shared/components/song-card/song-card';

@Component({
  imports: [SongCard],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  readonly songs = signal<Song[]>([]);

  constructor(
    private songService: Songservice,
    private playerService: Playerservice,
    private router: Router,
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

  navigateToSearch(): void {
    this.router.navigate(['/search']);
  }
}
