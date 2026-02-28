import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { 
  LeaveRequest, 
  CreateLeaveRequest, 
  UpdateLeaveRequest,
  LeaveType, 
  LeaveStatus,
  LeaveTypeLabels,
  LeaveStatusLabels,
  Employee
} from '../../core/models';
import { LeaveRequestService, EmployeeService } from '../../core/services';

@Component({
  selector: 'app-leave-request-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './leave-request-list.component.html',
  styleUrl: './leave-request-list.component.scss'
})
export class LeaveRequestListComponent implements OnInit {
  leaveRequests: LeaveRequest[] = [];
  employees: Employee[] = [];
  loading = true;
  showModal = false;
  saving = false;
  editingRequest: LeaveRequest | null = null;
  errorMessage = '';
  dateError = '';
  minDate = new Date().toISOString().split('T')[0];

  leaveTypes = [
    { value: LeaveType.Annual, label: 'Annual Leave' },
    { value: LeaveType.Sick, label: 'Sick Leave' },
    { value: LeaveType.Personal, label: 'Personal Leave' },
    { value: LeaveType.Unpaid, label: 'Unpaid Leave' }
  ];

  leaveStatuses = [
    { value: LeaveStatus.Pending, label: 'Pending' },
    { value: LeaveStatus.Approved, label: 'Approved' },
    { value: LeaveStatus.Rejected, label: 'Rejected' },
    { value: LeaveStatus.Cancelled, label: 'Cancelled' }
  ];

  formData: any = {
    employeeId: 0,
    leaveType: LeaveType.Annual,
    startDate: '',
    endDate: '',
    status: LeaveStatus.Pending,
    reason: ''
  };

  constructor(
    private leaveRequestService: LeaveRequestService,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    
    this.employeeService.getAll().subscribe({
      next: (employees) => this.employees = employees,
      error: (err) => console.error('Error loading employees:', err)
    });

    this.leaveRequestService.getAll().subscribe({
      next: (data) => {
        this.leaveRequests = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading leave requests:', err);
        this.loading = false;
      }
    });
  }

  openCreateModal(): void {
    this.editingRequest = null;
    this.errorMessage = '';
    this.dateError = '';
    const today = new Date().toISOString().split('T')[0];
    this.formData = {
      employeeId: 0,
      leaveType: LeaveType.Annual,
      startDate: today,
      endDate: today,
      status: LeaveStatus.Pending,
      reason: ''
    };
    this.showModal = true;
  }

  openEditModal(request: LeaveRequest): void {
    this.editingRequest = request;
    this.errorMessage = '';
    this.dateError = '';
    this.formData = {
      employeeId: request.employeeId,
      leaveType: request.leaveType,
      startDate: new Date(request.startDate).toISOString().split('T')[0],
      endDate: new Date(request.endDate).toISOString().split('T')[0],
      status: request.status,
      reason: request.reason || ''
    };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingRequest = null;
    this.errorMessage = '';
    this.dateError = '';
  }

  validateDates(): void {
    if (this.formData.startDate && this.formData.endDate) {
      const start = new Date(this.formData.startDate);
      const end = new Date(this.formData.endDate);
      
      if (end < start) {
        this.dateError = 'End date cannot be before start date';
      } else if (this.calculateDays() > 30) {
        this.dateError = 'Leave cannot exceed 30 days';
      } else {
        this.dateError = '';
      }
    }
  }

  calculateDays(): number {
    if (!this.formData.startDate || !this.formData.endDate) return 0;
    const start = new Date(this.formData.startDate);
    const end = new Date(this.formData.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  }

  saveRequest(form: NgForm): void {
    if (form.invalid || this.dateError || (!this.editingRequest && this.formData.employeeId === 0)) {
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    if (this.editingRequest) {
      const updateData: UpdateLeaveRequest = {
        startDate: new Date(this.formData.startDate),
        endDate: new Date(this.formData.endDate),
        leaveType: this.formData.leaveType,
        status: this.formData.status,
        reason: this.formData.reason || undefined
      };

      this.leaveRequestService.update(this.editingRequest.id, updateData).subscribe({
        next: () => {
          this.loadData();
          this.closeModal();
          this.saving = false;
        },
        error: (err) => {
          this.errorMessage = err.error || 'Failed to update leave request. Please try again.';
          this.saving = false;
        }
      });
    } else {
      const createData: CreateLeaveRequest = {
        employeeId: this.formData.employeeId,
        startDate: new Date(this.formData.startDate),
        endDate: new Date(this.formData.endDate),
        leaveType: this.formData.leaveType,
        reason: this.formData.reason || undefined
      };

      this.leaveRequestService.create(createData).subscribe({
        next: () => {
          this.loadData();
          this.closeModal();
          this.saving = false;
        },
        error: (err) => {
          this.errorMessage = err.error || 'Failed to create leave request. Please try again.';
          this.saving = false;
        }
      });
    }
  }

  deleteRequest(request: LeaveRequest): void {
    if (confirm(`Are you sure you want to delete this leave request? This action cannot be undone.`)) {
      this.leaveRequestService.delete(request.id).subscribe({
        next: () => this.loadData(),
        error: (err) => console.error('Error deleting leave request:', err)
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

  getLeaveTypeLabel(type: LeaveType): string {
    return LeaveTypeLabels[type] || 'Unknown';
  }

  getLeaveStatusLabel(status: LeaveStatus): string {
    return LeaveStatusLabels[status] || 'Unknown';
  }

  getStatusClass(status: LeaveStatus): string {
    switch (status) {
      case LeaveStatus.Pending: return 'badge-pending';
      case LeaveStatus.Approved: return 'badge-approved';
      case LeaveStatus.Rejected: return 'badge-rejected';
      case LeaveStatus.Cancelled: return 'badge-cancelled';
      default: return '';
    }
  }
}
