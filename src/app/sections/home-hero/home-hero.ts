import { Component } from '@angular/core';

@Component({
  selector: 'app-home-hero',
  standalone: true,
  template: `
  <section class="relative section-y bg-gradient-to-br from-brand-50 to-white border-b border-gray-200">
    <div class="container-max grid lg:grid-cols-2 gap-10 items-center">
      <div>
        <h1 class="h1-hero font-extrabold text-5xl leading-tight">
          Build better business apps — faster.
        </h1>
        <p class="p-lead mt-4 text-lg text-gray-700">
          A modern low-code platform to model, iterate, and ship to web or mobile with cloud-ready tooling.
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <a href="#" class="btn-primary px-6 py-3 text-lg font-semibold rounded-md shadow-md hover:bg-brand-700 transition">
            Try Mendix free
          </a>
          <a routerLink="/platform" class="btn-ghost px-6 py-3 text-lg font-semibold rounded-md hover:bg-gray-100 transition">
            Explore the platform
          </a>
        </div>
      </div>
      <div class="aspect-video rounded-2xl bg-gradient-to-br from-brand-100 to-white border shadow-lg">
        <!-- Placeholder for hero image or video -->
      </div>
    </div>
  </section>
  `
})
export class HomeHeroComponent {}
