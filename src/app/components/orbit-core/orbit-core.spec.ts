import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrbitCore } from './orbit-core';

describe('OrbitCore', () => {
  let component: OrbitCore;
  let fixture: ComponentFixture<OrbitCore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrbitCore],
    }).compileComponents();

    fixture = TestBed.createComponent(OrbitCore);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
