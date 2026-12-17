import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute, ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

/** SEO metadata a route can declare under `data.seo` in `app.routes.ts` */
export interface RouteSeoData {
  description: string;
  keywords?: string;
}

/**
 * Keeps the document's SEO tags (description, keywords, Open Graph, Twitter,
 * canonical URL) in sync with the active route. The page `<title>` itself is
 * set by the router from each route's `title`.
 */
@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);

  private readonly baseKeywords = '.NET Developer, Full Stack Developer, Developer from Iran, Senior Developer, 12 years experience';
  private readonly baseUrl = 'https://roohollah419.github.io/Roohollah-Khodabakhshi';

  private initialized = false;

  /**
   * Start updating SEO tags on every completed navigation.
   * The subscription lives as long as the application, like this service.
   */
  initialize(): void {
    if (this.initialized) {
      return;
    }
    this.initialized = true;

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(event => this.updateTags(this.deepestRoute(), event.urlAfterRedirects));
  }

  private deepestRoute(): ActivatedRouteSnapshot {
    let route = this.activatedRoute.snapshot;
    while (route.firstChild) {
      route = route.firstChild;
    }
    return route;
  }

  private updateTags(route: ActivatedRouteSnapshot, url: string): void {
    const path = url.split(/[?#]/)[0];
    const pageUrl = `${this.baseUrl}${path}`;

    this.updateCanonicalUrl(pageUrl);
    this.meta.updateTag({ property: 'og:url', content: pageUrl });
    this.meta.updateTag({ name: 'twitter:url', content: pageUrl });

    if (route.title) {
      this.meta.updateTag({ name: 'title', content: route.title });
      this.meta.updateTag({ property: 'og:title', content: route.title });
      this.meta.updateTag({ name: 'twitter:title', content: route.title });
    }

    const seo = route.data['seo'] as RouteSeoData | undefined;
    if (!seo) {
      return;
    }

    const keywords = seo.keywords ? `${seo.keywords}, ${this.baseKeywords}` : this.baseKeywords;

    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({ name: 'keywords', content: keywords });
    this.meta.updateTag({ property: 'og:description', content: seo.description });
    this.meta.updateTag({ name: 'twitter:description', content: seo.description });
  }

  private updateCanonicalUrl(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
