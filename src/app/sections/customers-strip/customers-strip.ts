import { Component } from '@angular/core';

@Component({
  selector: 'app-customers-strip',
  standalone: true,
  template: `
  <section class="py-12 bg-gray-50 border-t border-b border-gray-200">
    <div class="container-max">
      <h2 class="text-center text-2xl font-semibold mb-8">Trusted by leading companies</h2>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-90">
        <img src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Validata_logo.svg" alt="Validata" class="h-8 mx-auto" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Mercury_Logo.svg" alt="Mercury" class="h-8 mx-auto" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/NS_Logo.svg" alt="NS" class="h-8 mx-auto" />
        <img src="https://upload.wikimedia.org/wikipedia/en/7/7a/Aesseal_logo.svg" alt="Aesseal" class="h-8 mx-auto" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Fugro_logo.svg" alt="Fugro" class="h-8 mx-auto" />
        <img src="https://upload.wikimedia.org/wikipedia/en/0/0a/Koc_University_logo.svg" alt="Koc University" class="h-8 mx-auto" />
      </div>
      <div class="mt-12 max-w-3xl mx-auto text-center text-gray-700 italic">
        <p>"Mendix has transformed our development process, enabling us to deliver faster and with higher quality."</p>
        <p class="mt-2 font-semibold">- Jane Doe, CTO at Acme Corp</p>
      </div>
    </div>
  </section>
  `
})
export class CustomersStripComponent {}
