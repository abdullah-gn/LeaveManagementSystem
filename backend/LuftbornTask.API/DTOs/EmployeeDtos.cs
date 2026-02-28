using System.ComponentModel.DataAnnotations;

namespace LuftbornTask.API.DTOs;

public record EmployeeDto(
    int Id,
    string FirstName,
    string LastName,
    string Email,
    string Department,
    string FullName,
    DateTime CreatedAt
);

public record CreateEmployeeDto(
    [Required, MaxLength(100)] string FirstName,
    [Required, MaxLength(100)] string LastName,
    [Required, EmailAddress, MaxLength(255)] string Email,
    [Required, MaxLength(100)] string Department
);

public record UpdateEmployeeDto(
    [Required, MaxLength(100)] string FirstName,
    [Required, MaxLength(100)] string LastName,
    [Required, EmailAddress, MaxLength(255)] string Email,
    [Required, MaxLength(100)] string Department
);
