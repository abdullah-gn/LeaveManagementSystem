import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login-failed',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="login-failed-container">
      <div class="login-failed-card">
        <div class="icon">⚠️</div>
        <h1>Login Failed</h1>
        <p>We couldn't sign you in. This could be due to:</p>
        <ul>
          <li>Invalid credentials</li>
          <li>Account permissions</li>
          <li>Network issues</li>
        </ul>
        <button class="retry-btn" routerLink="/">
          Try Again
        </button>
      </div>
    </div>
  `,
  styles: [`
    .login-failed-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    
    .login-failed-card {
      background: white;
      padding: 3rem;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
      text-align: center;
      max-width: 400px;
    }
    
    .icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }
    
    h1 {
      color: #333;
      margin-bottom: 1rem;
    }
    
    p {
      color: #666;
      margin-bottom: 1rem;
    }
    
    ul {
      text-align: left;
      color: #666;
      margin-bottom: 2rem;
    }
    
    li {
      margin-bottom: 0.5rem;
    }
    
    .retry-btn {
      background: #667eea;
      color: white;
      border: none;
      padding: 12px 32px;
      border-radius: 6px;
      font-size: 1rem;
      cursor: pointer;
      transition: background 0.3s;
    }
    
    .retry-btn:hover {
      background: #5a6fd6;
    }
  `]
})
export class LoginFailedComponent {}
