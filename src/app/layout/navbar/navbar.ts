import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
  <header class="border-b bg-transparent backdrop-blur supports-[backdrop-filter]:bg-transparent sticky top-0 z-50 shadow-sm">
    <div class="container-max h-16 flex items-center justify-between">
      <a routerLink="/" class="flex items-center gap-2">
        <img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Mendix_Logo.svg" alt="Mendix" class="h-8 w-auto" />
        <span class="font-bold text-brand-700 text-xl">Mendix</span>
      </a>

      <nav class="hidden md:flex items-center gap-8 text-gray-700 font-semibold">
        <a routerLink="/platform" class="hover:text-brand-600 transition">Platform</a>
        <a routerLink="/solutions" class="hover:text-brand-600 transition">Solutions</a>
        <a routerLink="/marketplace" class="hover:text-brand-600 transition">Marketplace</a>
        <a routerLink="/developers" class="hover:text-brand-600 transition">Developers</a>
        <a routerLink="/partners" class="hover:text-brand-600 transition">Partners</a>
        <a routerLink="/resources" class="hover:text-brand-600 transition">Resources</a>
        <a routerLink="/company" class="hover:text-brand-600 transition">Company</a>
      </nav>

      <div class="flex items-center gap-3">
        <a routerLink="/contact-sales" class="btn-ghost hidden sm:inline-flex">Contact Sales</a>
        <a href="#" class="btn-primary">Try for Free</a>
      </div>
    </div>
  </header>
  `
})
export class NavbarComponent {}
