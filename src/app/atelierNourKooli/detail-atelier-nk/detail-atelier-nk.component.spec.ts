import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailAtelierNKComponent } from './detail-atelier-nk.component';

describe('DetailAtelierNKComponent', () => {
  let component: DetailAtelierNKComponent;
  let fixture: ComponentFixture<DetailAtelierNKComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailAtelierNKComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailAtelierNKComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
