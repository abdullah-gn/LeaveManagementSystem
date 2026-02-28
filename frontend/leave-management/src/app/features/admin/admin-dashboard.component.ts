import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { 
  LeaveRequest, 
  LeaveType, 
  LeaveStatus,
  LeaveTypeLabels,
  LeaveStatusLabels,
  UpdateLeaveRequest
} from '../../core/models';
import { LeaveRequestService } from '../../core/services';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent implements OnInit {
  allRequests: LeaveRequest[] = [];
  loading = true;
  processing: number | null = null;

  constructor(private leaveRequestService: LeaveRequestService) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.loading = true;
    this.leaveRequestService.getAll().subscribe({
      next: (data) => {
        this.allRequests = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading requests:', err);
        this.loading = false;
      }
    });
  }

  get pendingRequests(): LeaveRequest[] {
    return this.allRequests.filter(r => r.status === LeaveStatus.Pending);
  }

  get recentDecisions(): LeaveRequest[] {
    return this.allRequests
      .filter(r => r.status !== LeaveStatus.Pending)
      .slice(0, 5);
  }

  get pendingCount(): number {
    return this.allRequests.filter(r => r.status === LeaveStatus.Pending).length;
  }

  get approvedCount(): number {
    return this.allRequests.filter(r => r.status === LeaveStatus.Approved).length;
  }

  get rejectedCount(): number {
    return this.allRequests.filter(r => r.status === LeaveStatus.Rejected).length;
  }

  approveRequest(request: LeaveRequest): void {
    this.updateStatus(request, LeaveStatus.Approved);
  }

  rejectRequest(request: LeaveRequest): void {
    this.updateStatus(request, LeaveStatus.Rejected);
  }

  private updateStatus(request: LeaveRequest, status: LeaveStatus): void {
    this.processing = request.id;
    
    const updateData: UpdateLeaveRequest = {
      startDate: new Date(request.startDate),
      endDate: new Date(request.endDate),
      leaveType: request.leaveType,
      status: status,
      reason: request.reason || undefined
    };

    this.leaveRequestService.update(request.id, updateData).subscribe({
      next: () => {
        this.loadRequests();
        this.processing = null;
      },
      error: (err) => {
        console.error('Error updating request:', err);
        this.processing = null;
      }
    });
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
