import { Component, computed, OnInit, signal } from '@angular/core';
import { Song } from '../../core/models/song';
import { Songservice } from '../../core/services/songservice';
import { Playerservice } from '../../core/services/playerservice';
import { SongCard } from '../../core/shared/components/song-card/song-card';

@Component({
  selector: 'app-browse',
  imports: [SongCard],
  templateUrl: './browse.html',
  styleUrl: './browse.scss',
})
export class Browse implements OnInit {
  readonly songs = signal<Song[]>([]);
  readonly selectedGenre = signal('All');

  readonly genres = computed(() => {
    const uniqueGenres = new Set(this.songs().map((song) => song.genre));

    return ['All', ...uniqueGenres];
  });

  readonly filteredSongs = computed(() => {
    const genre = this.selectedGenre();

    if (genre === 'All') {
      return this.songs();
    }

    return this.songs().filter((song) => song.genre === genre);
  });

  constructor(
    private songService: Songservice,
    private playerService: Playerservice,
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

  selectGenre(genre: string): void {
    this.selectedGenre.set(genre);
  }

  playSong(song: Song): void {
    this.playerService.playSong(song, this.songs());
  }
}
