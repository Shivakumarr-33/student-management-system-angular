import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {
  students: Student[] = [];
  searchTerm = '';
  isEditMode = false;
  message = '';

  student: Student = {
    id: 0,
    fullName: '',
    email: '',
    course: '',
    age: 18
  };

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  get filteredStudents(): Student[] {
    const q = this.searchTerm.trim().toLowerCase();
    if (!q) {
      return this.students;
    }
    return this.students.filter(s =>
      s.fullName.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.course.toLowerCase().includes(q)
    );
  }

  saveStudent(form: any): void {
    if (form.invalid) {
      return;
    }

    if (this.isEditMode) {
      this.studentService.updateStudent(this.student);
      this.showMessage('Student updated successfully!');
    } else {
      this.studentService.addStudent({
        fullName: this.student.fullName,
        email: this.student.email,
        course: this.student.course,
        age: this.student.age
      });
      this.showMessage('Student added successfully!');
    }

    this.resetForm(form);
    this.loadStudents();
  }

  editStudent(s: Student): void {
    this.isEditMode = true;
    this.student = { ...s };
  }

  deleteStudent(s: Student): void {
    if (confirm(`Are you sure you want to delete ${s.fullName}?`)) {
      this.studentService.deleteStudent(s.id);
      this.showMessage('Student deleted successfully!');
      this.loadStudents();
    }
  }

  resetForm(form?: any): void {
    this.isEditMode = false;
    this.student = { id: 0, fullName: '', email: '', course: '', age: 18 };
    if (form) {
      form.resetForm({ age: 18 });
    }
  }

  private showMessage(text: string): void {
    this.message = text;
    setTimeout(() => (this.message = ''), 3000);
  }
}