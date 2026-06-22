import { TestBed } from '@angular/core/testing';

import { OtherReportsService } from './other-reports.service';

describe('OtherReportsService', () => {
  let service: OtherReportsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OtherReportsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
