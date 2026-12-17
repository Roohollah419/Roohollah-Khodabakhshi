import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CvGeneratorService } from '../../../core/services/cv-generator.service';
import { TelegramService } from '../../../core/services/telegram.service';

interface NavLink {
  path: string;
  label: string;
}

interface SocialLink {
  url: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {
  private readonly cvGeneratorService = inject(CvGeneratorService);
  readonly telegramService = inject(TelegramService);

  /** Whether the collapsed (mobile) navigation menu is open */
  readonly menuOpen = signal(false);

  readonly navLinks: NavLink[] = [
    { path: '/', label: 'About Me' },
    { path: '/skills', label: 'My Skills' },
    { path: '/services', label: 'Services' },
    { path: '/works', label: 'My Works' },
    { path: '/testimonials', label: 'Testimonials' },
    { path: '/contact', label: 'Contact Me' }
  ];

  readonly socialLinks: SocialLink[] = [
    { url: 'https://linkedin.com/in/roohollah-khodabakhshi', label: 'LinkedIn', icon: 'bi-linkedin' },
    { url: 'https://github.com/Roohollah419', label: 'GitHub', icon: 'bi-github' },
    { url: 'https://gitlab.com/roohollah419', label: 'GitLab', icon: 'bi-gitlab' },
    { url: 'https://www.instagram.com/r.khodabakhshi419', label: 'Instagram', icon: 'bi-instagram' },
    { url: 'https://t.me/roohollah419', label: 'Telegram', icon: 'bi-telegram' }
  ];

  toggleMenu(): void {
    this.menuOpen.update(open => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  /**
   * Downloads CV as PDF with current date
   */
  downloadCV(): void {
    this.cvGeneratorService.generateAndDownloadCV();
  }
}
