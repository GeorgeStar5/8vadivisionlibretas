import { Component, output } from '@angular/core';

@Component({
  imports: [],
  standalone: true,
  selector: 'app-loginform',
  styleUrl: './loginform.css',
  templateUrl: './loginform.html',
})
export class Loginform {
  close = output<void>();

  onClose(): void {
    this.close.emit();
  }
}
