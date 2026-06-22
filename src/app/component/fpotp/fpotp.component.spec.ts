import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FpotpComponent } from './fpotp.component';

describe('FpotpComponent', () => {
  let component: FpotpComponent;
  let fixture: ComponentFixture<FpotpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FpotpComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FpotpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
