import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-ar',
  templateUrl: './ar.page.html',
  styleUrls: ['./ar.page.scss'],
  standalone: false
})
export class ArPage implements OnInit {
  @Input() imageUrl!: string;
  sceneUrl!: SafeResourceUrl;

  constructor(
    private modalCtrl: ModalController,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <script src="https://aframe.io/releases/1.6.0/aframe.min.js"></script>
          <script src="https://raw.githack.com/AR-js-org/AR.js/3.4.7/aframe/build/aframe-ar.js"></script>
          <style>body { margin: 0; overflow: hidden; }</style>
        </head>
        <body>
          <a-scene embedded arjs="sourceType: webcam; debugUIEnabled: false;">
            <a-marker preset="hiro">
              <a-plane src="${this.imageUrl}"
                       position="0 0 0"
                       rotation="-90 0 0"
                       width="1"
                       height="1">
              </a-plane>
            </a-marker>
            <a-entity camera></a-entity>
          </a-scene>
        </body>
      </html>
    `;

    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);

    
    this.sceneUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  close() {
    this.modalCtrl.dismiss();
  }
}