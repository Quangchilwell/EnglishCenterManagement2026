import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { 
  LucideAngularModule, 
  LayoutDashboard, 
  BookOpen, 
  School, 
  GraduationCap, 
  UserCog,
  LogOut
} from 'lucide-angular';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatListModule,
    MatIconModule,
    LucideAngularModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  readonly LayoutDashboard = LayoutDashboard;
  readonly BookOpen = BookOpen;
  readonly School = School;
  readonly GraduationCap = GraduationCap;
  readonly UserCog = UserCog;
  readonly LogOut = LogOut;

  navItems = [
    { label: 'Tổng quan', icon: this.LayoutDashboard, route: '/' },
    { label: 'Quản lý Khóa học', icon: this.BookOpen, route: '/courses' },
    { label: 'Quản lý Lớp học', icon: this.School, route: '/classes' },
    { label: 'Danh sách Học viên', icon: this.GraduationCap, route: '/students' },
    { label: 'Quản lý Giáo viên', icon: this.UserCog, route: '/teachers' },
  ];
}
