using System.ComponentModel.DataAnnotations;
using LuftbornTask.Core.Enums;

namespace LuftbornTask.API.DTOs;

public record LeaveRequestDto(
    int Id,
    int EmployeeId,
    string EmployeeName,
    DateTime StartDate,
    DateTime EndDate,
    LeaveType LeaveType,
    LeaveStatus Status,
    string? Reason,
    int TotalDays,
    DateTime CreatedAt
);

public record CreateLeaveRequestDto(
    [Required] int EmployeeId,
    [Required] DateTime StartDate,
    [Required] DateTime EndDate,
    [Required] LeaveType LeaveType,
    [MaxLength(500)] string? Reason
);

public record UpdateLeaveRequestDto(
    [Required] DateTime StartDate,
    [Required] DateTime EndDate,
    [Required] LeaveType LeaveType,
    [Required] LeaveStatus Status,
    [MaxLength(500)] string? Reason
);
