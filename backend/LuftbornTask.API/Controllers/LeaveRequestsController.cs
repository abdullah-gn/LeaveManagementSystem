using LuftbornTask.API.DTOs;
using LuftbornTask.Core.Entities;
using LuftbornTask.Core.Enums;
using LuftbornTask.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LuftbornTask.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class LeaveRequestsController : ControllerBase
{
    private readonly ILeaveRequestRepository _leaveRequestRepository;
    private readonly IEmployeeRepository _employeeRepository;

    public LeaveRequestsController(
        ILeaveRequestRepository leaveRequestRepository,
        IEmployeeRepository employeeRepository)
    {
        _leaveRequestRepository = leaveRequestRepository;
        _employeeRepository = employeeRepository;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<LeaveRequestDto>>> GetAll()
    {
        var leaveRequests = await _leaveRequestRepository.GetAllWithEmployeesAsync();
        return Ok(leaveRequests.Select(MapToDto));
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<LeaveRequestDto>> GetById(int id)
    {
        var leaveRequest = await _leaveRequestRepository.GetWithEmployeeAsync(id);
        if (leaveRequest == null)
            return NotFound();

        return Ok(MapToDto(leaveRequest));
    }

    [HttpGet("employee/{employeeId}")]
    public async Task<ActionResult<IEnumerable<LeaveRequestDto>>> GetByEmployee(int employeeId)
    {
        var employee = await _employeeRepository.GetByIdAsync(employeeId);
        if (employee == null)
            return NotFound("Employee not found.");

        var leaveRequests = await _leaveRequestRepository.GetByEmployeeIdAsync(employeeId);
        
        return Ok(leaveRequests.Select(lr => new LeaveRequestDto(
            lr.Id,
            lr.EmployeeId,
            employee.FullName,
            lr.StartDate,
            lr.EndDate,
            lr.LeaveType,
            lr.Status,
            lr.Reason,
            lr.TotalDays,
            lr.CreatedAt
        )));
    }

    [HttpGet("status/{status}")]
    public async Task<ActionResult<IEnumerable<LeaveRequestDto>>> GetByStatus(LeaveStatus status)
    {
        var leaveRequests = await _leaveRequestRepository.GetByStatusAsync(status);
        return Ok(leaveRequests.Select(MapToDto));
    }

    [HttpPost]
    public async Task<ActionResult<LeaveRequestDto>> Create(CreateLeaveRequestDto dto)
    {
        var employee = await _employeeRepository.GetByIdAsync(dto.EmployeeId);
        if (employee == null)
            return BadRequest("Employee not found.");

        if (dto.EndDate < dto.StartDate)
            return BadRequest("End date must be after start date.");

        var leaveRequest = new LeaveRequest
        {
            EmployeeId = dto.EmployeeId,
            StartDate = dto.StartDate,
            EndDate = dto.EndDate,
            LeaveType = dto.LeaveType,
            Reason = dto.Reason,
            Status = LeaveStatus.Pending
        };

        var created = await _leaveRequestRepository.AddAsync(leaveRequest);
        created.Employee = employee;
        
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, MapToDto(created));
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<LeaveRequestDto>> Update(int id, UpdateLeaveRequestDto dto)
    {
        var leaveRequest = await _leaveRequestRepository.GetWithEmployeeAsync(id);
        if (leaveRequest == null)
            return NotFound();

        if (dto.EndDate < dto.StartDate)
            return BadRequest("End date must be after start date.");

        leaveRequest.StartDate = dto.StartDate;
        leaveRequest.EndDate = dto.EndDate;
        leaveRequest.LeaveType = dto.LeaveType;
        leaveRequest.Status = dto.Status;
        leaveRequest.Reason = dto.Reason;

        await _leaveRequestRepository.UpdateAsync(leaveRequest);
        return Ok(MapToDto(leaveRequest));
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        var leaveRequest = await _leaveRequestRepository.GetByIdAsync(id);
        if (leaveRequest == null)
            return NotFound();

        await _leaveRequestRepository.DeleteAsync(leaveRequest);
        return NoContent();
    }

    private static LeaveRequestDto MapToDto(LeaveRequest lr) => new(
        lr.Id,
        lr.EmployeeId,
        lr.Employee?.FullName ?? "Unknown",
        lr.StartDate,
        lr.EndDate,
        lr.LeaveType,
        lr.Status,
        lr.Reason,
        lr.TotalDays,
        lr.CreatedAt
    );
}
