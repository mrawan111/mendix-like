import { Component } from '@angular/core';
import { HomeHeroComponent } from '../../sections/home-hero/home-hero';
import { CustomersStripComponent } from '../../sections/customers-strip/customers-strip';
import { FeaturesGridComponent } from '../../sections/features-grid/features-grid';
import { CtaBandComponent } from '../../sections/cta-band/cta-band';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HomeHeroComponent, CustomersStripComponent, FeaturesGridComponent, CtaBandComponent],
  template: `
    <app-home-hero />
    <app-customers-strip />
    <app-features-grid />
    <app-cta-band />
  `
})
export class HomeComponent {}
