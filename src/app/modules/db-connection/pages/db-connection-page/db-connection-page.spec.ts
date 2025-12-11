import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DbConnectionPage } from './db-connection-page';

describe('DbConnectionPage', () => {
  let component: DbConnectionPage;
  let fixture: ComponentFixture<DbConnectionPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DbConnectionPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DbConnectionPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
