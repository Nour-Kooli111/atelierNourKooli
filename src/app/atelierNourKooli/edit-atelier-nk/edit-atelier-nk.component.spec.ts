import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAtelierNKComponent } from './edit-atelier-nk.component';

describe('EditAtelierNKComponent', () => {
  let component: EditAtelierNKComponent;
  let fixture: ComponentFixture<EditAtelierNKComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditAtelierNKComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditAtelierNKComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
