import { TestBed } from '@angular/core/testing';

import { TaxSlabUpdateServiceService } from './tax-slab-update-service.service';

describe('TaxSlabUpdateServiceService', () => {
  let service: TaxSlabUpdateServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaxSlabUpdateServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
