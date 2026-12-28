import { Component, inject } from '@angular/core';
import { Playerservice } from '../../core/services/playerservice';

@Component({
  imports: [],
  selector: 'app-player',
  styleUrl: './player.scss',
  templateUrl: './player.html',
})
export class Player {
  readonly playerService = inject(Playerservice);

  // Convert seconds into MM:SS format
  formatTime(seconds: number): string {
    if (!Number.isFinite(seconds)) {
      return '0:00';
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  onSeek(event: Event): void {
    const target = event.target as HTMLInputElement;
    const time = parseFloat(target.value);
    this.playerService.seekTo(time);
  }
}
