import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateWarehouseDialog } from './create-warehouse-dialog';

describe('CreateWarehouseDialog', () => {
  let component: CreateWarehouseDialog;
  let fixture: ComponentFixture<CreateWarehouseDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateWarehouseDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateWarehouseDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
