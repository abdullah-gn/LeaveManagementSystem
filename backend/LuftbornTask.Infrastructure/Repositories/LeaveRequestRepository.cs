using LuftbornTask.Core.Entities;
using LuftbornTask.Core.Enums;
using LuftbornTask.Core.Interfaces;
using LuftbornTask.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace LuftbornTask.Infrastructure.Repositories;

public class LeaveRequestRepository : Repository<LeaveRequest>, ILeaveRequestRepository
{
    public LeaveRequestRepository(ApplicationDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<LeaveRequest>> GetByEmployeeIdAsync(int employeeId)
    {
        return await _dbSet
            .Where(lr => lr.EmployeeId == employeeId)
            .OrderByDescending(lr => lr.CreatedAt)
            .ToListAsync();
    }

    public async Task<IEnumerable<LeaveRequest>> GetByStatusAsync(LeaveStatus status)
    {
        return await _dbSet
            .Include(lr => lr.Employee)
            .Where(lr => lr.Status == status)
            .OrderByDescending(lr => lr.CreatedAt)
            .ToListAsync();
    }

    public async Task<LeaveRequest?> GetWithEmployeeAsync(int id)
    {
        return await _dbSet
            .Include(lr => lr.Employee)
            .FirstOrDefaultAsync(lr => lr.Id == id);
    }

    public async Task<IEnumerable<LeaveRequest>> GetAllWithEmployeesAsync()
    {
        return await _dbSet
            .Include(lr => lr.Employee)
            .OrderByDescending(lr => lr.CreatedAt)
            .ToListAsync();
    }
}
