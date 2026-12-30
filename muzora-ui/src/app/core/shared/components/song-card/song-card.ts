import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Song } from '../../../models/song';

@Component({
  imports: [],
  selector: 'app-song-card',
  styleUrl: './song-card.scss',
  templateUrl: './song-card.html',
})
export class SongCard {
  @Input() song!: Song;

  @Output() selected = new EventEmitter<Song>();

  onSelect(): void {
    this.selected.emit(this.song);
  }
}
