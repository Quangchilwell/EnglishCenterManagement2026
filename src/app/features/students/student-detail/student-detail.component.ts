import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { StudentService } from '../../../core/services/student.service';
import { Student } from '../../../core/models/student.model';
import { LucideAngularModule, ArrowLeft, Mail, Phone, Calendar, BookOpen, CheckCircle, Clock } from 'lucide-angular';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './student-detail.component.html',
})
export class StudentDetailComponent implements OnInit {
  readonly ArrowLeft = ArrowLeft;
  readonly Mail = Mail;
  readonly Phone = Phone;
  readonly Calendar = Calendar;
  readonly BookOpen = BookOpen;
  readonly CheckCircle = CheckCircle;
  readonly Clock = Clock;

  student: Student | undefined;

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.student = this.studentService.getStudentById(id);
    }
  }
}
