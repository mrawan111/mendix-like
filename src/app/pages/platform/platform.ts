import { Component } from '@angular/core';

@Component({
  selector: 'app-platform',
  standalone: true,
  template: `
  <section class="section-y">
    <div class="container-max">
      <h1 class="text-3xl font-bold">Platform</h1>
      <p class="mt-3 text-gray-600">Overview of the low-code style capabilities: IDE, AI assist, collaboration, cloud, UI/UX, extensibility, data, governance, and support.</p>
      <!-- Add cards/anchors mirroring the sections from the platform page -->
    </div>
  </section>
  `
})
export class PlatformComponent {}
