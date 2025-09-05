import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablicaRedakComponent } from './tablica-redak.component';

describe('TablicaRedakComponent', () => {
  let component: TablicaRedakComponent;
  let fixture: ComponentFixture<TablicaRedakComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TablicaRedakComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TablicaRedakComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
