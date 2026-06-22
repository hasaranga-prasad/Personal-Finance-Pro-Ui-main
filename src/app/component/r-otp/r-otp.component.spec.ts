import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ROtpComponent } from './r-otp.component';

describe('ROtpComponent', () => {
  let component: ROtpComponent;
  let fixture: ComponentFixture<ROtpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ROtpComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ROtpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
