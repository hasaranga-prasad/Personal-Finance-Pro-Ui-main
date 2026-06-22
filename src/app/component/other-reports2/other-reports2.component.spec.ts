import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OtherReports2Component } from './other-reports2.component';

describe('OtherReports2Component', () => {
  let component: OtherReports2Component;
  let fixture: ComponentFixture<OtherReports2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OtherReports2Component]
    })
      .compileComponents();

    fixture = TestBed.createComponent(OtherReports2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
