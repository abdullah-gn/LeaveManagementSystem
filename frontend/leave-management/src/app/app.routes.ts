import { Routes } from '@angular/router';
import { MsalGuard } from '@azure/msal-angular';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/admin/admin-dashboard.component')
      .then(m => m.AdminDashboardComponent),
    canActivate: [MsalGuard]
  },
  {
    path: 'employees',
    loadComponent: () => import('./features/employees/employee-list.component')
      .then(m => m.EmployeeListComponent),
    canActivate: [MsalGuard]
  },
  {
    path: 'leave-requests',
    loadComponent: () => import('./features/leave-requests/leave-request-list.component')
      .then(m => m.LeaveRequestListComponent),
    canActivate: [MsalGuard]
  },
  {
    path: 'login-failed',
    loadComponent: () => import('./features/auth/login-failed.component')
      .then(m => m.LoginFailedComponent)
  }
];
