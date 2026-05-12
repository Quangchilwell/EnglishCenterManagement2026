import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { StudentService } from '../../../core/services/student.service';
import { Student } from '../../../core/models/student.model';
import { 
  LucideAngularModule, 
  Plus, 
  Search, 
  Mail, 
  Phone, 
  Calendar,
  MoreVertical,
  ChevronRight
} from 'lucide-angular';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    LucideAngularModule,
    MatButtonModule,
    MatMenuModule
  ],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent implements OnInit {
  readonly Plus = Plus;
  readonly Search = Search;
  readonly Mail = Mail;
  readonly Phone = Phone;
  readonly Calendar = Calendar;
  readonly MoreVertical = MoreVertical;
  readonly ChevronRight = ChevronRight;

  students: Student[] = [];
  filteredStudents: Student[] = [];

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.studentService.getStudents().subscribe(students => {
      this.students = students;
      this.filteredStudents = students;
    });
  }

  onSearch(event: Event): void {
    const query = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredStudents = this.students.filter(s => 
      s.name.toLowerCase().includes(query) || 
      s.course.toLowerCase().includes(query)
    );
  }

  viewDetail(studentId: string): void {
    this.router.navigate(['/students', studentId]);
  }

  deleteStudent(id: string, event: Event): void {
    event.stopPropagation();
    if (confirm('Bạn có chắc chắn muốn xóa học viên này?')) {
      this.studentService.deleteStudent(id);
    }
  }
}
