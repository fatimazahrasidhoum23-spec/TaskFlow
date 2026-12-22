import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChampNom } from './champ-nom';

describe('ChampNom', () => {
  let component: ChampNom;
  let fixture: ComponentFixture<ChampNom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChampNom],
    }).compileComponents();

    fixture = TestBed.createComponent(ChampNom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
