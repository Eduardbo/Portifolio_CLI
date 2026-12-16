import { TestBed } from '@angular/core/testing';
import { OrbitNavigation } from './orbit-navigation';

describe('OrbitNavigation', () => {
  let service: OrbitNavigation;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OrbitNavigation);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
