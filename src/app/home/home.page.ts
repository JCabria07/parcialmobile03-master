import { Component } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ArPage } from '../pages/ar/ar.page';
import { SupabaseService } from '../services/supabase';
import { AuthService } from '../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage {
  selectedFile: File | null = null;
  publicUrl: string | null = null;

  constructor(
    private modalCtrl: ModalController,
    private supabaseService: SupabaseService,
    private authService: AuthService,
    private router: Router
  ) {}

  // Abrir modal AR
  async openAR() {
    const modal = await this.modalCtrl.create({
      component: ArPage,
      componentProps: {
        imageUrl: this.publicUrl   // Pasamos la URL al modal
      }
    });
    await modal.present();
  }

  // Seleccionar archivo (solo una imagen)
  onFileSelected(event: any) {
    const fileList: FileList = event.target.files;
    if (fileList.length > 1) {
      console.error('Solo se permite subir una imagen');
      return;
    }
    this.selectedFile = fileList[0];
  }

  // Subir archivo a Supabase
  async upload() {
    if (!this.selectedFile) {
      console.error('No se seleccionó ningún archivo');
      return;
    }

    const filePath = `uploads/${Date.now()}-${this.selectedFile.name}`;

    try {
      await this.supabaseService.uploadImage(filePath, this.selectedFile);
      const { data } = this.supabaseService['supabase']
        .storage.from('ar-images')
        .getPublicUrl(filePath);
      this.publicUrl = data.publicUrl;
      console.log('URL pública:', this.publicUrl);
    } catch (error) {
      console.error('Error al subir la imagen:', error);
    }
  }

  async logout() {
    try {
      await this.authService.logout();
      this.router.navigate(['/login']); 
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  }


}