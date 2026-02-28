# Leave Management System (LeaveMS)

A full-stack leave management application built with **ASP.NET Core 8** and **Angular 19**. This project demonstrates CRUD operations, clean architecture, form validation, and includes SSO integration with Microsoft Entra ID.

![.NET](https://img.shields.io/badge/.NET-8.0-512BD4?logo=dotnet)
![Angular](https://img.shields.io/badge/Angular-19-DD0031?logo=angular)
![SQL Server](https://img.shields.io/badge/SQL%20Server-LocalDB-CC2927?logo=microsoftsqlserver)
![Azure AD](https://img.shields.io/badge/Azure%20AD-SSO-0078D4?logo=microsoftazure)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Azure AD Setup (SSO)](#azure-ad-setup-sso)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Screenshots](#-screenshots)
- [Author](#-author)

---

## ✨ Features

### Core Features
- ✅ **Employee Management** - Full CRUD operations for employees
- ✅ **Leave Request Management** - Submit, edit, and delete leave requests
- ✅ **Admin Dashboard** - Approve/Reject pending leave requests with statistics
- ✅ **Form Validation** - Client-side and server-side validation
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile

### Authentication
- 🔐 **SSO Authentication** - Microsoft Entra ID (Azure AD) integration
- 🛡️ **Protected Routes** - All routes require authentication
- 👤 **User Profile** - Display logged-in user info

### Leave Types
- 🏖️ Annual Leave
- 🤒 Sick Leave
- 👤 Personal Leave
- 💰 Unpaid Leave

### Leave Statuses
- ⏳ Pending
- ✅ Approved
- ❌ Rejected
- 🚫 Cancelled

---

## 🛠 Tech Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| .NET | 8.0 | Runtime |
| ASP.NET Core | 8.0 | Web API Framework |
| Entity Framework Core | 8.0 | ORM |
| Microsoft.Identity.Web | 3.8.2 | Azure AD Authentication |
| SQL Server | LocalDB | Database |
| Swagger/OpenAPI | 6.9 | API Documentation |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Angular | 19 | Frontend Framework |
| TypeScript | 5.6 | Language |
| MSAL Angular | 3.1 | Azure AD Authentication |
| SCSS | - | Styling |
| RxJS | 7.8 | Reactive Programming |

### Architecture
- **Backend**: Clean Architecture (3-layer)
- **Frontend**: Feature-based module structure with standalone components

---

## 📁 Project Structure

```
LuftbornTask/
├── backend/
│   ├── LuftbornTask.sln
│   ├── LuftbornTask.API/              # Web API Layer
│   │   ├── Controllers/               # API Controllers
│   │   ├── DTOs/                      # Data Transfer Objects
│   │   ├── Program.cs                 # Application entry point
│   │   └── appsettings.json           # Configuration
│   ├── LuftbornTask.Core/             # Domain Layer
│   │   ├── Entities/                  # Domain entities
│   │   ├── Enums/                     # Enumerations
│   │   └── Interfaces/                # Repository interfaces
│   └── LuftbornTask.Infrastructure/   # Data Access Layer
│       ├── Data/                      # DbContext
│       ├── Migrations/                # EF Core migrations
│       └── Repositories/              # Repository implementations
├── frontend/
│   └── leave-management/              # Angular Application
│       └── src/
│           ├── app/
│           │   ├── core/              # Services, Models, Auth
│           │   │   ├── auth/          # MSAL Configuration
│           │   │   ├── models/        # TypeScript interfaces
│           │   │   └── services/      # HTTP services
│           │   ├── features/          # Feature modules
│           │   │   ├── admin/         # Admin dashboard
│           │   │   ├── auth/          # Login failed page
│           │   │   ├── employees/     # Employee management
│           │   │   └── leave-requests/# Leave request management
│           │   └── shared/            # Shared components
│           ├── environments/          # Environment configs
│           └── styles.scss            # Global styles
├── STUDY_GUIDE.md                     # Interview preparation guide
├── PROJECT_DOCUMENTATION.md           # Technical documentation
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js 20+](https://nodejs.org/) (includes npm)
- [SQL Server LocalDB](https://docs.microsoft.com/en-us/sql/database-engine/configure-windows/sql-server-express-localdb)
- [Azure Account](https://azure.microsoft.com/free) (free tier for SSO)

### Azure AD Setup (SSO)

> **Note**: Microsoft Entra ID (Azure AD) is FREE for this use case!

1. **Go to** [portal.azure.com](https://portal.azure.com)

2. **Search** "Microsoft Entra ID" → Click it

3. **App registrations** → **"+ New registration"**
   - Name: `LeaveMS`
   - Supported account types: `Single tenant`
   - Redirect URI: Select `Single-page application (SPA)` → `http://localhost:4200`
   - Click **Register**

4. **Copy these values** from the Overview page:
   ```
   Application (client) ID: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   Directory (tenant) ID:   xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   ```

5. **Expose an API**:
   - Click "Expose an API" → "Add" next to Application ID URI
   - Accept default: `api://YOUR_CLIENT_ID`
   - "Add a scope":
     - Scope name: `access_as_user`
     - Who can consent: `Admins and users`
     - Display name: `Access LeaveMS API`
     - Click **Add scope**

6. **API Permissions**:
   - Click "API permissions" → "Add a permission"
   - Microsoft Graph → Delegated → Add: `openid`, `profile`, `email`, `User.Read`
   - Click **"Grant admin consent"**

### Backend Setup

1. **Update configuration** - Edit `backend/LuftbornTask.API/appsettings.json`:
   ```json
   {
     "AzureAd": {
       "Instance": "https://login.microsoftonline.com/",
       "TenantId": "YOUR_TENANT_ID",
       "ClientId": "YOUR_CLIENT_ID",
       "Audience": "api://YOUR_CLIENT_ID"
     }
   }
   ```

2. **Navigate to backend folder**
   ```bash
   cd backend
   ```

3. **Restore NuGet packages**
   ```bash
   dotnet restore
   ```

4. **Apply database migrations**
   ```bash
   cd LuftbornTask.API
   dotnet ef database update --project ../LuftbornTask.Infrastructure
   ```

5. **Run the API**
   ```bash
   dotnet run
   ```

6. **Verify** - Open https://localhost:7001/swagger

### Frontend Setup

1. **Update configuration** - Edit `frontend/leave-management/src/environments/environment.ts`:
   ```typescript
   export const environment = {
     production: false,
     apiUrl: 'https://localhost:7001/api',
     azureAd: {
       clientId: 'YOUR_CLIENT_ID',
       tenantId: 'YOUR_TENANT_ID',
       redirectUri: 'http://localhost:4200'
     }
   };
   ```

2. **Navigate to frontend folder**
   ```bash
   cd frontend/leave-management
   ```

3. **Install npm packages**
   ```bash
   npm install
   ```

4. **Run the application**
   ```bash
   npm start
   ```

5. **Open** http://localhost:4200
   - You will be redirected to Microsoft login
   - After authentication, you'll be redirected back to the app

---

## 📚 API Documentation

### Base URL
```
https://localhost:7001/api
```

### Authentication
All endpoints require Bearer token authentication:
```http
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1...
```

### Employees Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/employees` | Get all employees |
| GET | `/employees/{id}` | Get employee by ID |
| POST | `/employees` | Create new employee |
| PUT | `/employees/{id}` | Update employee |
| DELETE | `/employees/{id}` | Delete employee |

### Leave Requests Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/leaverequests` | Get all leave requests |
| GET | `/leaverequests/{id}` | Get leave request by ID |
| GET | `/leaverequests/employee/{employeeId}` | Get by employee |
| GET | `/leaverequests/status/{status}` | Get by status |
| POST | `/leaverequests` | Create new leave request |
| PUT | `/leaverequests/{id}` | Update leave request |
| DELETE | `/leaverequests/{id}` | Delete leave request |

---

## 🗄 Database Schema

### Employees Table
| Column | Type | Constraints |
|--------|------|-------------|
| Id | int | Primary Key, Auto-increment |
| FirstName | nvarchar(100) | Required |
| LastName | nvarchar(100) | Required |
| Email | nvarchar(255) | Required, Unique |
| Department | nvarchar(100) | Required |
| CreatedAt | datetime2 | Default: UTC Now |
| UpdatedAt | datetime2 | Nullable |

### LeaveRequests Table
| Column | Type | Constraints |
|--------|------|-------------|
| Id | int | Primary Key, Auto-increment |
| EmployeeId | int | Foreign Key → Employees |
| StartDate | datetime2 | Required |
| EndDate | datetime2 | Required |
| LeaveType | int | Required (1-4) |
| Status | int | Default: 1 (Pending) |
| Reason | nvarchar(500) | Nullable |
| CreatedAt | datetime2 | Default: UTC Now |
| UpdatedAt | datetime2 | Nullable |

---

## 🔒 SSO Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS errors | Ensure CORS is configured in `Program.cs` |
| Invalid redirect URI | URIs must match exactly in Azure and code |
| Token not being sent | Check MSAL interceptor configuration |
| 401 Unauthorized | Verify scopes and API permissions in Azure |
| Login loop | Clear browser cache and local storage |

---

## 📸 Screenshots

### Login Flow
*Microsoft SSO login page*

### Dashboard
*Admin dashboard with statistics and pending requests*

### Employee List
*Employee management with CRUD operations*

---

## 👨‍💻 Author

**Abdullah** - Senior Full Stack Developer (.NET/Angular)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
