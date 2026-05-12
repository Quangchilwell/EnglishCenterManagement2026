import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private courses: Course[] = [
    {
      id: '1',
      name: 'IELTS Foundation',
      description: 'Cung cấp kiến thức nền tảng cho người mới bắt đầu học IELTS.',
      price: 5000000,
      duration: '3 tháng'
    },
    {
      id: '2',
      name: 'IELTS Intensive',
      description: 'Khóa học cấp tốc tập trung vào các kỹ năng giải đề.',
      price: 8000000,
      duration: '2 tháng'
    },
    {
      id: '3',
      name: 'Communicative English',
      description: 'Luyện kỹ năng nghe nói phản xạ với giáo viên bản ngữ.',
      price: 4500000,
      duration: '4 tháng'
    },
    {
      id: '4',
      name: 'Toeic 600+',
      description: 'Khóa học cam kết đầu ra Toeic trên 600 điểm.',
      price: 3500000,
      duration: '3 tháng'
    },
    {
      id: '5',
      name: 'English for Kids',
      description: 'Khóa học tiếng Anh vui nhộn dành cho trẻ em.',
      price: 3000000,
      duration: '6 tháng'
    }
  ];

  private coursesSubject = new BehaviorSubject<Course[]>(this.courses);

  constructor() {}

  getCourses(): Observable<Course[]> {
    return this.coursesSubject.asObservable();
  }

  addCourse(course: Omit<Course, 'id'>): void {
    const newCourse = {
      ...course,
      id: Math.random().toString(36).substring(2, 9)
    };
    this.courses = [...this.courses, newCourse];
    this.coursesSubject.next(this.courses);
  }

  updateCourse(updatedCourse: Course): void {
    this.courses = this.courses.map(course => 
      course.id === updatedCourse.id ? updatedCourse : course
    );
    this.coursesSubject.next(this.courses);
  }

  deleteCourse(id: string): void {
    this.courses = this.courses.filter(course => course.id !== id);
    this.coursesSubject.next(this.courses);
  }
}
