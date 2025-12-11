import { Routes } from '@angular/router';
import { LoginComponent } from './screens/login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { ProtectGuard } from './guards/protect.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'login', component: LoginComponent, canActivate: [AuthGuard] },
    {
        path: 'dashboard',
        loadComponent: () =>
            import('./screens/dashboard/dashboard.component').then(
                (m) => m.DashboardComponent
            ),
        canActivate: [ProtectGuard],
    },
    {
        path: 'warehouses',
        loadComponent: () =>
            import('./screens/warehouses/warehouses').then((m) => m.Warehouses),
        canActivate: [ProtectGuard],
    },
    {
        path: 'products',
        loadComponent: () =>
            import('./screens/products/products.component').then(
                (m) => m.ProductsComponent
            ),
        canActivate: [ProtectGuard],
        children: [
            {
                path: 'inventory',
                loadComponent: () =>
                    import('./screens/products/products.component').then(
                        (m) => m.ProductsComponent
                    ),
                canActivate: [ProtectGuard],
            },
        ],
    },
];
