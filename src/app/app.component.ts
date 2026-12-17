import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { MainLayoutComponent } from './shared/components/main-layout/main-layout.component';
import { SeoService } from './core/services/seo.service';
import { TelegramService } from './core/services/telegram.service';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MainLayoutComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
  private readonly telegramService = inject(TelegramService);
  private readonly seoService = inject(SeoService);
  private readonly router = inject(Router);
  private routerSubscription?: Subscription;

  ngOnInit(): void {
    this.seoService.initialize();

    if (this.telegramService.isTelegram()) {
      this.setupTelegramBackButton();
    }
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
    this.telegramService.hideBackButton();
  }

  /**
   * Shows the Telegram back button on non-home routes; it navigates home on click
   */
  private setupTelegramBackButton(): void {
    this.routerSubscription = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        const isHome = event.urlAfterRedirects === '/' || event.urlAfterRedirects === '';

        if (isHome) {
          this.telegramService.hideBackButton();
        } else {
          this.telegramService.showBackButton(() => {
            this.router.navigate(['/']);
          });
        }
      });
  }
}
