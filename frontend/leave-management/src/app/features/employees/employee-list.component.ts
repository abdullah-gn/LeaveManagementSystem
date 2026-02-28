import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Employee, CreateEmployee, UpdateEmployee } from '../../core/models';
import { EmployeeService } from '../../core/services';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.scss'
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  loading = true;
  showModal = false;
  saving = false;
  editingEmployee: Employee | null = null;
  errorMessage = '';

  departments = [
    'Engineering',
    'Human Resources',
    'Finance',
    'Marketing',
    'Sales',
    'Operations',
    'Customer Support',
    'Product',
    'Design',
    'Legal'
  ];

  formData: CreateEmployee = {
    firstName: '',
    lastName: '',
    email: '',
    department: ''
  };

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.employeeService.getAll().subscribe({
      next: (data) => {
        this.employees = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading employees:', err);
        this.loading = false;
      }
    });
  }

  openCreateModal(): void {
    this.editingEmployee = null;
    this.errorMessage = '';
    this.formData = { firstName: '', lastName: '', email: '', department: '' };
    this.showModal = true;
  }

  openEditModal(employee: Employee): void {
    this.editingEmployee = employee;
    this.errorMessage = '';
    this.formData = {
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      department: employee.department
    };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingEmployee = null;
    this.errorMessage = '';
  }

  saveEmployee(form: NgForm): void {
    if (form.invalid) {
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    if (this.editingEmployee) {
      this.employeeService.update(this.editingEmployee.id, this.formData as UpdateEmployee).subscribe({
        next: () => {
          this.loadEmployees();
          this.closeModal();
          this.saving = false;
        },
        error: (err) => {
          this.errorMessage = err.error || 'Failed to update employee. Please try again.';
          this.saving = false;
        }
      });
    } else {
      this.employeeService.create(this.formData).subscribe({
        next: () => {
          this.loadEmployees();
          this.closeModal();
          this.saving = false;
        },
        error: (err) => {
          this.errorMessage = err.error || 'Failed to create employee. Please try again.';
          this.saving = false;
        }
      });
    }
  }

  deleteEmployee(employee: Employee): void {
    if (confirm(`Are you sure you want to delete ${employee.fullName}? This action cannot be undone.`)) {
      this.employeeService.delete(employee.id).subscribe({
        next: () => this.loadEmployees(),
        error: (err) => console.error('Error deleting employee:', err)
      });
    }
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
}
