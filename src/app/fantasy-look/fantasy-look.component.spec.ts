import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FantasyLookComponent } from './fantasy-look.component';

describe('FantasyLookComponent', () => {
  let component: FantasyLookComponent;
  let fixture: ComponentFixture<FantasyLookComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FantasyLookComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FantasyLookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
