import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'courses',
        loadComponent: () => import('./features/courses/course-list/course-list.component').then(m => m.CourseListComponent)
      },
      {
        path: 'classes',
        loadComponent: () => import('./features/classes/class-list/class-list.component').then(m => m.ClassListComponent)
      },
      {
        path: 'students',
        children: [
          {
            path: '',
            loadComponent: () => import('./features/students/student-list/student-list.component').then(m => m.StudentListComponent)
          },
          {
            path: ':id',
            loadComponent: () => import('./features/students/student-detail/student-detail.component').then(m => m.StudentDetailComponent)
          }
        ]
      },
      {
        path: 'teachers',
        loadComponent: () => import('./features/teachers/teacher-list/teacher-list.component').then(m => m.TeacherListComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
