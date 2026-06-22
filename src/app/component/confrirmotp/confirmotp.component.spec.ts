import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfrirmotpComponent } from './confirmotp.component';

describe('ConfrirmotpComponent', () => {
  let component: ConfrirmotpComponent;
  let fixture: ComponentFixture<ConfrirmotpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfrirmotpComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfrirmotpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
