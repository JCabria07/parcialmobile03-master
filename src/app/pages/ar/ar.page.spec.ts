import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ARPage } from './ar.page';

describe('ARPage', () => {
  let component: ARPage;
  let fixture: ComponentFixture<ARPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ARPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
