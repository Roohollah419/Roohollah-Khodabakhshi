import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { SeoService } from './seo.service';

@Component({ standalone: true, template: '' })
class DummyComponent {}

describe('SeoService', () => {
  let router: Router;
  let meta: Meta;

  const canonicalHref = () =>
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.getAttribute('href');

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'skills',
            title: 'Skills title',
            component: DummyComponent,
            data: { seo: { description: 'Skills description', keywords: 'Skills keyword' } }
          },
          { path: 'plain', component: DummyComponent }
        ])
      ]
    });

    router = TestBed.inject(Router);
    meta = TestBed.inject(Meta);
    TestBed.inject(SeoService).initialize();
  });

  it('applies the route description, keywords and title after navigation', async () => {
    await router.navigateByUrl('/skills');

    expect(meta.getTag('name="description"')?.content).toBe('Skills description');
    expect(meta.getTag('property="og:description"')?.content).toBe('Skills description');
    expect(meta.getTag('name="keywords"')?.content).toContain('Skills keyword, ');
    expect(meta.getTag('property="og:title"')?.content).toBe('Skills title');
  });

  it('points the canonical URL at the current page, without query string', async () => {
    await router.navigateByUrl('/skills?ref=test');

    expect(canonicalHref()).toBe('https://roohollah419.github.io/Roohollah-Khodabakhshi/skills');
    expect(meta.getTag('property="og:url"')?.content).toBe('https://roohollah419.github.io/Roohollah-Khodabakhshi/skills');
  });

  it('keeps the previous description when a route declares no SEO data', async () => {
    await router.navigateByUrl('/skills');
    await router.navigateByUrl('/plain');

    expect(meta.getTag('name="description"')?.content).toBe('Skills description');
    expect(canonicalHref()).toBe('https://roohollah419.github.io/Roohollah-Khodabakhshi/plain');
  });
});
