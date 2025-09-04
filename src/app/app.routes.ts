import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent) },
  { path: 'platform', loadComponent: () => import('./pages/platform/platform').then(m => m.PlatformComponent) },
  { path: 'solutions', loadComponent: () => import('./pages/solutions/solutions').then(m => m.Solutions) },
  { path: 'pricing', loadComponent: () => import('./pages/pricing/pricing').then(m => m.Pricing) },
  { path: 'resources', loadComponent: () => import('./pages/resources/resources').then(m => m.Resources) },
  { path: 'company', loadComponent: () => import('./pages/company/company').then(m => m.Company) },
  { path: '**', redirectTo: '' }
];
