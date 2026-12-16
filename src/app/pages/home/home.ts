import { Component } from '@angular/core';
import { OrbitStageComponent } from '../../components/orbit-stage/orbit-stage';
import { OrbitCore } from '../../components/orbit-core/orbit-core';
import { OrbitSatelliteComponent } from '../../components/orbit-satellite/orbit-satellite';
import { OrbitNodeComponent } from '../../components/orbit-node/orbit-node';
import { OrbitHudComponent } from '../../components/orbit-hud/orbit-hud';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    OrbitStageComponent,
    OrbitCore,
    OrbitSatelliteComponent,
    OrbitNodeComponent,
    OrbitHudComponent,
  ],
  template: `
    <app-orbit-stage>
      <!-- Moldura HUD estilo Alien: Isolation ao redor da órbita -->
      <app-orbit-hud />

      <!-- Núcleo central -->
      <app-orbit-core link="/hub" sectorLabel="CORE_STATION" label="HOME / ABOUT" />

      <!-- Por padrão só o título; o restante (setor, metadados) surge no hover. -->
      <app-orbit-satellite
        link="/projetos"
        sectorLabel="SECTOR_01"
        label="Projetos"
        metaLabel="DIST: 12u"
        [radius]="220"
        [duration]="60"
        [size]="40"
        [phase]="0.0"
      />

      <app-orbit-node
        link="/experiencia"
        sectorLabel="SECTOR_02"
        titleLabel="experience_timeline"
        [metaLines]="['PING: 22ms']"
        [radius]="340"
        [duration]="85"
        [size]="44"
        [reverse]="true"
        [phase]="0.33"
      />

      <app-orbit-satellite
        link="/contato"
        sectorLabel="SECTOR_03"
        label="Contato"
        metaLabel="PING: 31ms"
        [radius]="460"
        [duration]="115"
        [size]="46"
        [phase]="0.66"
      />
    </app-orbit-stage>
  `,
})
export class Home {}
