import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FnewpasswordComponent } from './fnewpassword.component';

describe('FnewpasswordComponent', () => {
  let component: FnewpasswordComponent;
  let fixture: ComponentFixture<FnewpasswordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FnewpasswordComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FnewpasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
