import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Mainbar } from '../widgets/mainbar/ui/mainbar';

@Component({
  imports: [RouterOutlet, Mainbar],
  standalone: true,
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}
