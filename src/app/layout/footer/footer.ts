import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
  <footer class="border-t bg-gray-50 text-gray-700">
    <div class="container-max section-y grid md:grid-cols-4 gap-10">
      <div>
        <div class="flex items-center gap-2">
          <img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Mendix_Logo.svg" alt="Mendix" class="h-8 w-auto" />
          <span class="font-bold text-brand-700 text-xl">Mendix</span>
        </div>
        <p class="mt-4 text-gray-600 max-w-xs">
          Build better software, faster with Mendix low-code platform.
        </p>
      </div>

      <div>
        <h4 class="font-semibold mb-3">Getting Started</h4>
        <ul class="space-y-2 text-gray-600">
          <li><a routerLink="/resources" class="hover:text-brand-600 transition">Intro to low-code</a></li>
          <li><a routerLink="/resources" class="hover:text-brand-600 transition">Use cases</a></li>
          <li><a routerLink="/resources" class="hover:text-brand-600 transition">Evaluation guide</a></li>
          <li><a routerLink="/resources" class="hover:text-brand-600 transition">Customer stories</a></li>
        </ul>
      </div>

      <div>
        <h4 class="font-semibold mb-3">Platform</h4>
        <ul class="space-y-2 text-gray-600">
          <li><a routerLink="/platform" class="hover:text-brand-600 transition">IDE & AI</a></li>
          <li><a routerLink="/platform" class="hover:text-brand-600 transition">Cloud</a></li>
          <li><a routerLink="/platform" class="hover:text-brand-600 transition">UI/UX</a></li>
          <li><a routerLink="/platform" class="hover:text-brand-600 transition">Governance</a></li>
        </ul>
      </div>

      <div>
        <h4 class="font-semibold mb-3">Company</h4>
        <ul class="space-y-2 text-gray-600">
          <li><a routerLink="/company" class="hover:text-brand-600 transition">About</a></li>
          <li><a routerLink="/company" class="hover:text-brand-600 transition">Careers</a></li>
          <li><a routerLink="/company" class="hover:text-brand-600 transition">Contact</a></li>
          <li><a routerLink="/resources" class="hover:text-brand-600 transition">Blog</a></li>
        </ul>
      </div>
    </div>

    <div class="border-t">
      <div class="container-max py-6 text-sm text-gray-500 flex flex-wrap items-center justify-between gap-4">
        <span>© {{ currentYear }} Mendix. All rights reserved.</span>
        <nav class="flex gap-4">
          <a href="#" class="hover:text-brand-600 transition">Privacy</a>
          <a href="#" class="hover:text-brand-600 transition">Terms</a>
          <a href="#" class="hover:text-brand-600 transition">Security</a>
        </nav>
      </div>
    </div>
  </footer>
  `
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
