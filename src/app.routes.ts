import {Routes} from '@angular/router';
import {AppLayout} from '@layout/component/app.layout';
import {MY_ROUTES} from "@routes";
import { ListAsignatureComponent } from '@modules/admin/work-flows/teacher-component/components/list-asignature-component/list-asignature-component';

export const appRoutes: Routes = [
    {
        path: MY_ROUTES.main,
        component: AppLayout,
        children: [
            {
                path: MY_ROUTES.adminPages.base,
                loadChildren: () => import('./app/pages/admin/admin.routes')
            }
        ]
    },

    {path: '**', redirectTo: '/404'}
];
