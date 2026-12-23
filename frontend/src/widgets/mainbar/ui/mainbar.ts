import { Component, output } from '@angular/core';
import { Sound } from '../../../shared/services/sound/sound';

@Component({
  imports: [],
  selector: 'app-mainbar',
  standalone: true,
  styleUrl: './mainbar.css',
  templateUrl: './mainbar.html',
})
export class Mainbar {
  constructor(private sound: Sound) {}

  loginRequested = output<void>();

  onClickLoginButton(): void {
    this.sound.play('minecraft-legacy-selection.mp3');
    this.loginRequested.emit();
  }
}