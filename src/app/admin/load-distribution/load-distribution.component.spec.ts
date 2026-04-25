import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoadDistributionComponent } from './load-distribution.component';

describe('LoadDistributionComponent', () => {
  let component: LoadDistributionComponent;
  let fixture: ComponentFixture<LoadDistributionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoadDistributionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoadDistributionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
