import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage {
  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private toastCtrl: ToastController,
    private router: Router
  ) {}

  async loginEmail() {
    if (!this.email || !this.password) {
      this.showToast('Por favor ingresa correo y contraseña ✍️'); // con emojis mas breve xd
      return;
    }

    try {
      await this.authService.loginWithEmail(this.email, this.password);
      this.showToast('Bienvenido 👋');
      this.router.navigateByUrl('/home', { replaceUrl: true });
    } catch (err: any) {
      this.showToast(err.message);
    }
  }

  async loginGoogle() {
    try {
      await this.authService.loginWithGoogle();
      this.showToast('Bienvenido 👋');
      this.router.navigateByUrl('/home', { replaceUrl: true });
    } catch (err: any) {
      this.showToast(err.message);
    }
  }

  private async showToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      position: 'bottom',
      color: 'primary',
    });
    toast.present();
  }
}