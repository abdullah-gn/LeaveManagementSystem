using LuftbornTask.Core.Entities;
using LuftbornTask.Core.Enums;

namespace LuftbornTask.Core.Interfaces;

public interface ILeaveRequestRepository : IRepository<LeaveRequest>
{
    Task<IEnumerable<LeaveRequest>> GetByEmployeeIdAsync(int employeeId);
    Task<IEnumerable<LeaveRequest>> GetByStatusAsync(LeaveStatus status);
    Task<LeaveRequest?> GetWithEmployeeAsync(int id);
    Task<IEnumerable<LeaveRequest>> GetAllWithEmployeesAsync();
}
