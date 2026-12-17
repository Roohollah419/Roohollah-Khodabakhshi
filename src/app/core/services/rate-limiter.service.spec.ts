import { TestBed } from '@angular/core/testing';
import { RateLimiterService } from './rate-limiter.service';

describe('RateLimiterService', () => {
  let service: RateLimiterService;

  beforeEach(() => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date(2026, 0, 1));
    service = TestBed.inject(RateLimiterService);
  });

  afterEach(() => {
    jasmine.clock().uninstall();
  });

  it('allows the first submission', () => {
    expect(service.canSubmit()).toBeTrue();
    expect(service.getTimeUntilNextSubmission()).toBe(0);
  });

  it('blocks a second submission for 60 seconds', () => {
    service.recordSubmission();

    jasmine.clock().tick(59_000);
    expect(service.canSubmit()).toBeFalse();
    expect(service.getTimeUntilNextSubmission()).toBe(1);

    jasmine.clock().tick(1_000);
    expect(service.canSubmit()).toBeTrue();
  });
});
