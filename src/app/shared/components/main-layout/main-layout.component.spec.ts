import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MainLayoutComponent } from './main-layout.component';

describe('MainLayoutComponent', () => {
  let component: MainLayoutComponent;
  let fixture: ComponentFixture<MainLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainLayoutComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MainLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders a router link for every navigation entry', () => {
    const links: HTMLAnchorElement[] = Array.from(fixture.nativeElement.querySelectorAll('a.nav-link'));

    expect(links.map(a => a.getAttribute('href'))).toEqual(component.navLinks.map(l => l.path));
  });

  it('opens the mobile menu with the toggler and closes it when a link is clicked', () => {
    const menu: HTMLElement = fixture.nativeElement.querySelector('.navbar-collapse');

    fixture.nativeElement.querySelector('.navbar-toggler').click();
    fixture.detectChanges();
    expect(menu.classList).toContain('show');

    component.closeMenu();
    fixture.detectChanges();
    expect(menu.classList).not.toContain('show');
  });
});
