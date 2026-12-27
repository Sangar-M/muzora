import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './features/home/home';
import { Songservice } from './core/services/songservice';
import { Song } from './core/models/song';

@Component({
  imports: [Home,RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('muzora-ui');
}
