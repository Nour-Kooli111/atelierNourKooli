import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAtelierNKComponent } from './add-atelier-nk.component';

describe('AddAtelierNKComponent', () => {
  let component: AddAtelierNKComponent;
  let fixture: ComponentFixture<AddAtelierNKComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddAtelierNKComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddAtelierNKComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
