import { Component } from '@angular/core';
import { OrbitCore } from '../../components/orbit-core/orbit-core';
import { OrbitSatelliteComponent } from '../../components/orbit-satellite/orbit-satellite';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [OrbitCore, OrbitSatelliteComponent],
  template: `
    <main class="stage">
      <app-orbit-core link="/core" />
      <app-orbit-satellite
        link="/contato"
        label="satell: contato"
        [radius]="405"
        [squash]="0.62"
        [tilt]="-230"
        [duration]="54"
        [size]="54"
        [imageSrc]="'/assets/satelite.png'"
      />
    </main>
  `,
  styles: `
    .stage {
      position: relative;
      min-height: 100vh;
      background: #080d08;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `,
})
export class Home {}
