import {Injectable, signal } from '@angular/core';
import { Song } from '../models/song';

@Injectable({
  providedIn: 'root',
})
export class Playerservice {
  private audio = new Audio();

  private playQueue: Song[] = [];
  private currentSongIndex: number = -1;

  readonly currentSong = signal<Song | null>(null);
  readonly duration = signal(0);
  readonly isPlaying = signal(false);
  readonly currentTime = signal(0);

  constructor(){
    this.audio.addEventListener('timeupdate', () => {
      this.currentTime.set(this.audio.currentTime);
    });

    this.audio.addEventListener('loadedmetadata', () => {
      this.duration.set(this.audio.duration||0);
    });

    this.audio.addEventListener('ended', () => {
      this.playNext();
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying.set(false);
    });

    this.audio.addEventListener('play', () => {
      this.isPlaying.set(true);
    });
  }

  playSong(song: Song, songs: Song[]): void {
    this.playQueue = songs;
    this.currentSongIndex = this.playQueue.findIndex(
      (s) => s.id === song.id
    );
    this.currentSong.set(song);
    this.currentTime.set(0);
    this.duration.set(0);
    this.audio.src = song.audioUrl;
    this.audio.load();
    this.audio.play()
      .catch(error => {
        console.error('Unable to play the audio:', error);
      });
  }

  playNext(): void {
    if(this.currentSongIndex>-1 && this.currentSongIndex<this.playQueue.length-1){
      this.currentSongIndex++;
      this.playSong(this.playQueue[this.currentSongIndex], this.playQueue);
    }
    else{
      this.isPlaying.set(false);
    }
  }

  playPrevious(): void {
    if(this.currentSongIndex>0){
      this.currentSongIndex--;
      this.playSong(this.playQueue[this.currentSongIndex], this.playQueue);
    }
  }

  togglePlayPause(): void {
    if(this.audio.paused){
      this.audio.play()
        .catch(error => console.log("Unable to play the audio:", error));
    }
    else{
      this.audio.pause();
    }
  }

  seekTo(time: number): void {
    if(time>=0 && time<=this.audio.duration){
      this.audio.currentTime = time;
      this.currentTime.set(time);
    }
  }
}
