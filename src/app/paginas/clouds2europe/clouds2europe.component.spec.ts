import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Clouds2europeComponent } from './clouds2europe.component';

describe('Clouds2europeComponent', () => {
  let component: Clouds2europeComponent;
  let fixture: ComponentFixture<Clouds2europeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Clouds2europeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Clouds2europeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
