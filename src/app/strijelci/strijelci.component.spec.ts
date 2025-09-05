import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrijelciComponent } from './strijelci.component';

describe('StrijelciComponent', () => {
  let component: StrijelciComponent;
  let fixture: ComponentFixture<StrijelciComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StrijelciComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StrijelciComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
