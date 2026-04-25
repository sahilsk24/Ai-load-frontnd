import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserAccountingComponent } from './user-accounting.component';

describe('UserAccountingComponent', () => {
  let component: UserAccountingComponent;
  let fixture: ComponentFixture<UserAccountingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserAccountingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserAccountingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
