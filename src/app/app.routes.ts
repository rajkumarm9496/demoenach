import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then(m => m.LoginComponent),
  },
  {
    path: '',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent),
      },
      {
        path: 'company-add',
        loadComponent: () => import('./company-add/company-add.component').then(m => m.CompanyAddComponent),
      },
      {
        path: 'company-view',
        loadComponent: () => import('./company-view/company-view.component').then(m => m.CompanyViewComponent),
      },
      {
        path: 'merchant-add',
        loadComponent: () => import('./merchant-add/merchant-add.component').then(m => m.MerchantAddComponent),
      },
      {
        path: 'merchant-view',
        loadComponent: () => import('./merchant-view/merchant-view.component').then(m => m.MerchantViewComponent),
      },
      {
        path: 'mandate-emandate',
        loadComponent: () => import('./mandate-emandate/mandate-emandate.component').then(m => m.MandateEmandateComponent),
      },
      {
        path: 'mandate-bulk',
        loadComponent: () => import('./mandate-bulk/mandate-bulk.component').then(m => m.MandateBulkComponent),
      },
      {
        path: 'mandate-physical',
        loadComponent: () => import('./mandate-physical/mandate-physical.component').then(m => m.MandatePhysicalComponent),
      },
      {
        path: 'mandate-esign',
        loadComponent: () => import('./mandate-esign/mandate-esign.component').then(m => m.MandateEsignComponent),
      },
      {
        path: 'mandate-dashboard',
        loadComponent: () => import('./mandate-dashboard/mandate-dashboard.component').then(m => m.MandateDashboardComponent),
      },
      {
        path: 'presentation-notification',
        loadComponent: () => import('./presentation-notification/presentation-notification.component').then(m => m.PresentationNotificationComponent),
      },
      {
        path: 'presentation-ccr',
        loadComponent: () => import('./presentation-ccr/presentation-ccr.component').then(m => m.PresentationCcrComponent),
      },
      {
        path: 'presentation-today',
        loadComponent: () => import('./presentation-today/presentation-today.component').then(m => m.PresentationTodayComponent),
      },
      {
        path: 'presentation-cart',
        loadComponent: () => import('./presentation-cart/presentation-cart.component').then(m => m.PresentationCartComponent),
      },
      {
        path: 'presentation-report',
        loadComponent: () => import('./presentation-report/presentation-report.component').then(m => m.PresentationReportComponent),
      },
      {
        path: 'setup-vanghee',
        loadComponent: () => import('./setup-vanghee/setup-vanghee.component').then(m => m.SetupVangheeComponent),
      },
      {
        path: 'location-management',
        loadComponent: () => import('./location-management/location-management.component').then(m => m.LocationManagementComponent),
      },
      {
        path: 'user-creation',
        loadComponent: () => import('./user-creation/user-creation.component').then(m => m.UserCreationComponent),
      },
      { path: '**', redirectTo: 'dashboard' },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
