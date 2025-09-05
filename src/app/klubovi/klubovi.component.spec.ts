import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KluboviComponent } from './klubovi.component';

describe('KluboviComponent', () => {
  let component: KluboviComponent;
  let fixture: ComponentFixture<KluboviComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [KluboviComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(KluboviComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
