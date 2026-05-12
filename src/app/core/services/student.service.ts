import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: Student[] = [
    {
      id: '1',
      name: 'Nguyễn Văn A',
      avatar: 'https://i.pravatar.cc/150?u=1',
      course: 'IELTS Foundation',
      tuitionStatus: 'paid',
      email: 'vana@gmail.com',
      phone: '0901234567',
      joinDate: '2024-01-15'
    },
    {
      id: '2',
      name: 'Trần Thị B',
      avatar: 'https://i.pravatar.cc/150?u=2',
      course: 'Communicative English',
      tuitionStatus: 'unpaid',
      email: 'thib@gmail.com',
      phone: '0902345678',
      joinDate: '2024-02-10'
    },
    {
      id: '3',
      name: 'Lê Văn C',
      avatar: 'https://i.pravatar.cc/150?u=3',
      course: 'IELTS Intensive',
      tuitionStatus: 'paid',
      email: 'vanc@gmail.com',
      phone: '0903456789',
      joinDate: '2024-03-05'
    },
    {
      id: '4',
      name: 'Phạm Minh D',
      avatar: 'https://i.pravatar.cc/150?u=4',
      course: 'Toeic 600+',
      tuitionStatus: 'paid',
      email: 'minhd@gmail.com',
      phone: '0904567890',
      joinDate: '2024-03-12'
    },
    {
      id: '5',
      name: 'Hoàng Anh E',
      avatar: 'https://i.pravatar.cc/150?u=5',
      course: 'English for Kids',
      tuitionStatus: 'unpaid',
      email: 'anhe@gmail.com',
      phone: '0905678901',
      joinDate: '2024-04-01'
    }
  ];

  private studentsSubject = new BehaviorSubject<Student[]>(this.students);

  constructor() {}

  getStudents(): Observable<Student[]> {
    return this.studentsSubject.asObservable();
  }

  getStudentById(id: string): Student | undefined {
    return this.students.find(s => s.id === id);
  }

  addStudent(student: Omit<Student, 'id'>): void {
    const newStudent = {
      ...student,
      id: Math.random().toString(36).substring(2, 9)
    };
    this.students = [...this.students, newStudent];
    this.studentsSubject.next(this.students);
  }

  updateStudent(updatedStudent: Student): void {
    this.students = this.students.map(s => 
      s.id === updatedStudent.id ? updatedStudent : s
    );
    this.studentsSubject.next(this.students);
  }

  deleteStudent(id: string): void {
    this.students = this.students.filter(s => s.id !== id);
    this.studentsSubject.next(this.students);
  }
}
