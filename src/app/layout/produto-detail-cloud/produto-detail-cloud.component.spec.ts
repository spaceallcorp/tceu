import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdutoDetailCloudComponent } from './produto-detail-cloud.component';

describe('ProdutoDetailCloudComponent', () => {
  let component: ProdutoDetailCloudComponent;
  let fixture: ComponentFixture<ProdutoDetailCloudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdutoDetailCloudComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdutoDetailCloudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
