import {Routes} from '@angular/router';
import {MY_ROUTES} from '@routes';
import {CareerComponent} from "@modules/admin/work-flows/career-registration/components/career/career.component";
import {GradeListComponent} from "@modules/admin/work-flows/teacher-component/components/grade-list/grade-list.component";
import { TeacherDistributionListComponent } from './work-flows/teacher-component/components/teacher-distribution-list.component/teacher-distribution-list.component';
export default [
    {
        path: MY_ROUTES.adminPages.user.base,
        title: 'Listado de Usuarios',
        loadComponent: () => CareerComponent
    },
    {
        path: 'teacher',
        children: [
            {
                path: '', // Se activa al entrar a: /main/admin/teacher
                title: 'Distribución Académica',
                loadComponent: () => TeacherDistributionListComponent,
                data: { breadcrumb: 'Distribución Académica' }
            },
            {
                path: 'grades', // Se activa al entrar a: /main/admin/teacher/grades
                title: 'Calificaciones',
                loadComponent: () => GradeListComponent,
                data: { breadcrumb: 'Calificaciones' }
            }
        ]
    }   


] as Routes;
