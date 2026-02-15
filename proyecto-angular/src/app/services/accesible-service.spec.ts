import { TestBed } from '@angular/core/testing';

import { AccesibleService } from './accesible-service';

describe('AccesibleService', () => {
  let service: AccesibleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AccesibleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
