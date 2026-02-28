import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Subject, filter, takeUntil } from 'rxjs';
import { 
  MsalService, 
  MsalBroadcastService, 
  MSAL_GUARD_CONFIG, 
  MsalGuardConfiguration 
} from '@azure/msal-angular';
import { 
  InteractionStatus, 
  RedirectRequest,
  EventMessage,
  EventType,
  AuthenticationResult
} from '@azure/msal-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  isAuthenticated = false;
  userName: string | undefined;
  userEmail: string | undefined;
  
  private readonly destroying$ = new Subject<void>();

  constructor(
    @Inject(MSAL_GUARD_CONFIG) private msalGuardConfig: MsalGuardConfiguration,
    private msalService: MsalService,
    private msalBroadcastService: MsalBroadcastService
  ) {}

  ngOnInit(): void {
    // Handle redirect after login
    this.msalService.handleRedirectObservable().subscribe();

    // Update authentication state
    this.msalBroadcastService.inProgress$
      .pipe(
        filter((status: InteractionStatus) => status === InteractionStatus.None),
        takeUntil(this.destroying$)
      )
      .subscribe(() => {
        this.setAuthenticationState();
      });

    // Listen for login success
    this.msalBroadcastService.msalSubject$
      .pipe(
        filter((msg: EventMessage) => msg.eventType === EventType.LOGIN_SUCCESS),
        takeUntil(this.destroying$)
      )
      .subscribe((result: EventMessage) => {
        const payload = result.payload as AuthenticationResult;
        this.msalService.instance.setActiveAccount(payload.account);
        this.setAuthenticationState();
      });
  }

  ngOnDestroy(): void {
    this.destroying$.next();
    this.destroying$.complete();
  }

  private setAuthenticationState(): void {
    const accounts = this.msalService.instance.getAllAccounts();
    this.isAuthenticated = accounts.length > 0;
    
    if (this.isAuthenticated) {
      const account = accounts[0];
      this.userName = account.name;
      this.userEmail = account.username;
      this.msalService.instance.setActiveAccount(account);
    }
  }

  login(): void {
    if (this.msalGuardConfig.authRequest) {
      this.msalService.loginRedirect({ 
        ...this.msalGuardConfig.authRequest 
      } as RedirectRequest);
    } else {
      this.msalService.loginRedirect();
    }
  }

  logout(): void {
    this.msalService.logoutRedirect({
      postLogoutRedirectUri: '/'
    });
  }
}
