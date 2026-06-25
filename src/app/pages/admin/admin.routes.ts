import {Routes} from '@angular/router';
import {MY_ROUTES} from '@routes';
import {CareerComponent} from "@modules/admin/work-flows/career-registration/components/career/career.component";
import { ListAsignatureComponent } from './work-flows/teacher-component/components/list-asignature-component/list-asignature-component';

export default [
    {
        path: MY_ROUTES.adminPages.user.base,
        title: 'Listado de Usuarios',
        loadComponent: () => CareerComponent
    },
    {
        path: 'teacher',
        title: 'Listado de estudiantes',
        loadComponent: () => ListAsignatureComponent
    }   


] as Routes;
