import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bidule } from './bidule';

describe('Bidule', () => {
  let component: Bidule;
  let fixture: ComponentFixture<Bidule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bidule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bidule);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
