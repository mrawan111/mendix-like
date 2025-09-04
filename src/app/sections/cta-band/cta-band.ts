import { Component } from '@angular/core';

@Component({
  selector: 'app-cta-band',
  standalone: true,
  template: `
  <section class="section-y bg-brand-600">
    <div class="container-max text-white flex flex-col sm:flex-row items-center justify-between gap-6">
      <div>
        <h3 class="text-3xl font-extrabold">Start building today</h3>
        <p class="opacity-90 mt-1 text-lg">Spin up your first app in minutes.</p>
      </div>
      <a href="#" class="btn-ghost bg-white text-brand-700 border-0 px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition">
        Get started — it’s free
      </a>
    </div>
  </section>
  `
})
export class CtaBandComponent {}
