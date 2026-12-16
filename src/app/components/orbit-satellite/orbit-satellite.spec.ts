import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrbitSatellite } from './orbit-satellite';

describe('OrbitSatellite', () => {
  let component: OrbitSatellite;
  let fixture: ComponentFixture<OrbitSatellite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrbitSatellite],
    }).compileComponents();

    fixture = TestBed.createComponent(OrbitSatellite);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
