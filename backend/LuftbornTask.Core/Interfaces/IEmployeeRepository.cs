using LuftbornTask.Core.Entities;

namespace LuftbornTask.Core.Interfaces;

public interface IEmployeeRepository : IRepository<Employee>
{
    Task<Employee?> GetByEmailAsync(string email);
    Task<Employee?> GetWithLeaveRequestsAsync(int id);
}
