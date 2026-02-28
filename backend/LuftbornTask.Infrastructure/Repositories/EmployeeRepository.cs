using LuftbornTask.Core.Entities;
using LuftbornTask.Core.Interfaces;
using LuftbornTask.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace LuftbornTask.Infrastructure.Repositories;

public class EmployeeRepository : Repository<Employee>, IEmployeeRepository
{
    public EmployeeRepository(ApplicationDbContext context) : base(context)
    {
    }

    public async Task<Employee?> GetByEmailAsync(string email)
    {
        return await _dbSet.FirstOrDefaultAsync(e => e.Email == email);
    }

    public async Task<Employee?> GetWithLeaveRequestsAsync(int id)
    {
        return await _dbSet
            .Include(e => e.LeaveRequests)
            .FirstOrDefaultAsync(e => e.Id == id);
    }
}
