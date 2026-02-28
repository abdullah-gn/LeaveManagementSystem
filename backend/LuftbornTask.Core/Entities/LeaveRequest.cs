using LuftbornTask.Core.Enums;

namespace LuftbornTask.Core.Entities;

public class LeaveRequest : BaseEntity
{
    public int EmployeeId { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public LeaveType LeaveType { get; set; }
    public LeaveStatus Status { get; set; } = LeaveStatus.Pending;
    public string? Reason { get; set; }
    
    public int TotalDays => (EndDate - StartDate).Days + 1;
    
    public Employee Employee { get; set; } = null!;
}
