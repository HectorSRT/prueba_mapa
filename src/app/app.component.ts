import { Component } from '@angular/core';
import { MapaComponent } from './mapa/mapa.component'; // <— importa el componente

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MapaComponent], // <— y agrégalo aquí
  template: `<app-mapa></app-mapa>`,
})
export class AppComponent {}
