import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { Course } from '../../../core/models/course.model';

@Component({
  selector: 'app-course-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './course-dialog.component.html',
  styles: `
    mat-form-field {
      width: 100%;
    }
    ::ng-deep .mat-mdc-dialog-content {
      max-height: none !important;
      overflow-y: hidden !important;
      border-bottom: none !important;
      border-top: none !important;
    }
  `,
})
export class CourseDialogComponent implements OnInit {
  courseForm!: FormGroup;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CourseDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { course?: Course }
  ) {
    this.isEditMode = !!data?.course;
  }

  ngOnInit(): void {
    this.courseForm = this.fb.group({
      id: [this.data?.course?.id || ''],
      name: [this.data?.course?.name || '', [Validators.required, Validators.minLength(3)]],
      description: [this.data?.course?.description || '', [Validators.required]],
      price: [this.data?.course?.price || '', [Validators.required, Validators.min(0)]],
      duration: [this.data?.course?.duration || '', [Validators.required]],
    });
  }

  onSubmit(): void {
    if (this.courseForm.valid) {
      this.dialogRef.close(this.courseForm.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
