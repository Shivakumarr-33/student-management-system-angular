import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: Student[] = [
    { id: 1, fullName: 'Tarak', email: 'ntr33@gmail.com', course: 'Angular', age: 22 },
    { id: 2, fullName: 'Suriya', email: 'suriya@gmail.com', course: 'Java', age: 24 },
    { id: 3, fullName: 'Prabhas', email: 'prabhas01@gmail.com', course: 'Python', age: 21 }
  ];

  private nextId = 4;

  getStudents(): Student[] {
    return this.students;
  }

  addStudent(student: Omit<Student, 'id'>): void {
    this.students.push({
      id: this.nextId++,
      ...student
    });
  }

  updateStudent(updated: Student): void {
    const index = this.students.findIndex(s => s.id === updated.id);
    if (index !== -1) {
      this.students[index] = { ...updated };
    }
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }
}