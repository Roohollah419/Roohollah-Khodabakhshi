import { TestBed } from '@angular/core/testing';
import { CvGeneratorService } from './cv-generator.service';

describe('CvGeneratorService', () => {
  let service: CvGeneratorService;

  beforeEach(() => {
    service = TestBed.inject(CvGeneratorService);
  });

  it('builds a CV that spans at least one page', () => {
    expect(service.buildCv().getNumberOfPages()).toBeGreaterThan(0);
  });

  it('numbers every page in the footer', () => {
    const doc = service.buildCv();
    const pageCount = doc.getNumberOfPages();

    expect(doc.output()).toContain(`Page ${pageCount} of ${pageCount}`);
  });
});
