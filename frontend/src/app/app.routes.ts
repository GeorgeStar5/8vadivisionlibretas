import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: 'registro-libreta',
                loadComponent: () => import('../pages/registrador/ui/registrador').then((m) => m.Registrador),
            }
        ]
    }
];
