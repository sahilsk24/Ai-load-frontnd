import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServerHealthComponent } from './server-health.component';

describe('ServerHealthComponent', () => {
  let component: ServerHealthComponent;
  let fixture: ComponentFixture<ServerHealthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServerHealthComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServerHealthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
