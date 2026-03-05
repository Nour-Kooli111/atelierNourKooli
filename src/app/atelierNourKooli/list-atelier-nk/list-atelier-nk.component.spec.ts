import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAtelierNKComponent } from './list-atelier-nk.component';

describe('ListAtelierNKComponent', () => {
  let component: ListAtelierNKComponent;
  let fixture: ComponentFixture<ListAtelierNKComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListAtelierNKComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAtelierNKComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
