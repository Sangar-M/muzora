import { TestBed } from '@angular/core/testing';
import { Songservice } from './songservice';

describe('Songservice', () => {
  let service: Songservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Songservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
