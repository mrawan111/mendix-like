import { Component } from '@angular/core';

@Component({
  selector: 'app-features-grid',
  standalone: true,
  template: `
  <section class="section-y bg-white">
    <div class="container-max">
      <h2 class="text-3xl font-bold text-center text-gray-900">Everything you need to deliver</h2>
      <p class="mt-3 text-gray-600 max-w-2xl mx-auto text-center">
        From collaborative modeling to cloud deployment and governance — all in one workflow.
      </p>

      <div class="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div class="p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
          <div class="mb-4 text-brand-600">
            <!-- Icon placeholder -->
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
          </div>
          <h3 class="font-semibold text-lg text-gray-900">Visual IDE</h3>
          <p class="mt-2 text-gray-600">Model apps, reuse components, and preview instantly.</p>
        </div>
        <div class="p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
          <div class="mb-4 text-brand-600">
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>
          </div>
          <h3 class="font-semibold text-lg text-gray-900">AI Assist</h3>
          <p class="mt-2 text-gray-600">Speed up modeling with context-aware suggestions.</p>
        </div>
        <div class="p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
          <div class="mb-4 text-brand-600">
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><polygon points="12 2 22 22 2 22"/></svg>
          </div>
          <h3 class="font-semibold text-lg text-gray-900">Collaboration</h3>
          <p class="mt-2 text-gray-600">Work with business & devs in the same flow.</p>
        </div>
        <div class="p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
          <div class="mb-4 text-brand-600">
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/></svg>
          </div>
          <h3 class="font-semibold text-lg text-gray-900">Cloud & DevOps</h3>
          <p class="mt-2 text-gray-600">Deploy to your preferred cloud with CI/CD hooks.</p>
        </div>
        <div class="p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
          <div class="mb-4 text-brand-600">
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
          </div>
          <h3 class="font-semibold text-lg text-gray-900">UI/UX</h3>
          <p class="mt-2 text-gray-600">Responsive components and theming.</p>
        </div>
        <div class="p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
          <div class="mb-4 text-brand-600">
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>
          </div>
          <h3 class="font-semibold text-lg text-gray-900">Extensibility</h3>
          <p class="mt-2 text-gray-600">Add code when you need it via APIs & widgets.</p>
        </div>
        <div class="p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
          <div class="mb-4 text-brand-600">
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><polygon points="12 2 22 22 2 22"/></svg>
          </div>
          <h3 class="font-semibold text-lg text-gray-900">Data</h3>
          <p class="mt-2 text-gray-600">Connect to databases & services securely.</p>
        </div>
        <div class="p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
          <div class="mb-4 text-brand-600">
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/></svg>
          </div>
          <h3 class="font-semibold text-lg text-gray-900">Governance</h3>
          <p class="mt-2 text-gray-600">Controls for roles, reviews, and compliance.</p>
        </div>
        <div class="p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
          <div class="mb-4 text-brand-600">
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
          </div>
          <h3 class="font-semibold text-lg text-gray-900">Support</h3>
          <p class="mt-2 text-gray-600">Docs, learning paths, and community.</p>
        </div>
      </div>
    </div>
  </section>
  `
})
export class FeaturesGridComponent {}
