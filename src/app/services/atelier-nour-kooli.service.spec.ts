import { TestBed } from '@angular/core/testing';

import { AtelierNourKooliService } from './atelier-nour-kooli.service';

describe('AtelierNourKooliService', () => {
  let service: AtelierNourKooliService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AtelierNourKooliService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
