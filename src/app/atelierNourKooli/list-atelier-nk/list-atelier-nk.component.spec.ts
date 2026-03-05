import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAtelierNkComponent } from './list-atelier-nk.component';

describe('ListAtelierNKComponent', () => {
  let component: ListAtelierNkComponent;
  let fixture: ComponentFixture<ListAtelierNkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListAtelierNkComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAtelierNkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
