import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Registrador } from './registrador';

describe('Registrador', () => {
  let component: Registrador;
  let fixture: ComponentFixture<Registrador>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Registrador],
    }).compileComponents();

    fixture = TestBed.createComponent(Registrador);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
