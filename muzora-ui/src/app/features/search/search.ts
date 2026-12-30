import { Component, signal, computed, OnInit } from '@angular/core';
import { Song } from '../../core/models/song';
import { Songservice } from '../../core/services/songservice';
import { Playerservice } from '../../core/services/playerservice';
import { Router } from '@angular/router';
import {SongCard} from '../../core/shared/components/song-card/song-card';

@Component({
  selector: 'app-search',
  imports: [SongCard],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search implements OnInit {
  readonly songs = signal<Song[]>([]);
  readonly searchTerm = signal('');

  readonly filteredSongs = computed(() => {
    const searchValue = this.searchTerm().toLowerCase().trim();

    if (!searchValue) {
      return [];
    }

    return this.songs().filter(
      (song) =>
        song.title.toLowerCase().includes(searchValue) ||
        song.artist.toLowerCase().includes(searchValue) ||
        song.album.toLowerCase().includes(searchValue) ||
        song.genre.toLowerCase().includes(searchValue),
    );
  });

  constructor(
    private songService: Songservice,
    private playerService: Playerservice,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.songService.getSongs().subscribe({
      next: (response) => {
        this.songs.set(response);
      },
      error: (error) => {
        console.error('Unable to fetch songs:', error);
      },
    });
  }

  updateSearch(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.searchTerm.set(input.value);
  }

  playSong(song: Song): void {
    this.playerService.playSong(song, this.songs());
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }
}
