import { AfterViewInit, Component } from '@angular/core';
import * as L from 'leaflet';
import 'leaflet-boundary-canvas'; // <- importa el plugin

@Component({
  selector: 'app-mapa',
  standalone: true,
  template: `<div id="map" style="height:100vh;width:100%"></div>`,
})
export class MapaComponent implements AfterViewInit {
  async ngAfterViewInit(): Promise<void> {
    const mexicoBounds = L.latLngBounds([14.4, -118.5], [32.8, -86.7]);

    const map = L.map('map', {
      maxBounds: mexicoBounds,
      maxBoundsViscosity: 1.0,
      minZoom: 4,
      worldCopyJump: false,
    }).fitBounds(mexicoBounds);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      noWrap: true,
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    const resp = await fetch('/assets/mexico.geojson');
    const geo = await resp.json();

    const mask = (L as any).boundaryCanvas(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      { polygon: geo.features ? geo.features[0].geometry : geo.geometry }
    );
    mask.addTo(map);

    const geoLayer = L.geoJSON(geo);
    map.fitBounds(geoLayer.getBounds());

    L.marker([19.4326, -99.1332]).addTo(map).bindPopup('CDMX');
  }
}
