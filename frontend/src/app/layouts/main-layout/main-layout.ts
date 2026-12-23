import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Mainbar } from '../../../widgets/mainbar/ui/mainbar';
import { Loginform } from '../../../widgets/loginform/ui/loginform';

@Component({
  imports: [Mainbar, RouterOutlet, Loginform],
  selector: 'app-main-layout',
  standalone: true,
  styleUrl: './main-layout.css',
  templateUrl: './main-layout.html',
})
export class MainLayout {

  showLoginForm: boolean = false;

  openLoginForm(): void {
    this.showLoginForm = true;
  }

  closeLoginForm(): void {
    this.showLoginForm = false;
  }
}