import { MsalGuardConfiguration, MsalInterceptorConfiguration } from '@azure/msal-angular';
import { BrowserCacheLocation, InteractionType, LogLevel, PublicClientApplication } from '@azure/msal-browser';
import { environment } from '../../../environments/environment';

/**
 * MSAL Configuration for Microsoft Entra ID (Azure AD) Authentication
 * 
 * Replace YOUR_CLIENT_ID and YOUR_TENANT_ID with values from Azure Portal:
 * 1. Go to portal.azure.com
 * 2. Search "Microsoft Entra ID" → App registrations → Your app
 * 3. Copy "Application (client) ID" and "Directory (tenant) ID"
 */

export const msalConfig = {
  auth: {
    clientId: environment.azureAd.clientId,
    authority: `https://login.microsoftonline.com/${environment.azureAd.tenantId}`,
    redirectUri: environment.azureAd.redirectUri,
    postLogoutRedirectUri: environment.azureAd.redirectUri
  },
  cache: {
    cacheLocation: BrowserCacheLocation.LocalStorage,
    storeAuthStateInCookie: false
  },
  system: {
    loggerOptions: {
      loggerCallback: (level: LogLevel, message: string, containsPii: boolean) => {
        if (containsPii) return;
        switch (level) {
          case LogLevel.Error:
            console.error(message);
            break;
          case LogLevel.Warning:
            console.warn(message);
            break;
          case LogLevel.Info:
            console.info(message);
            break;
          case LogLevel.Verbose:
            console.debug(message);
            break;
        }
      },
      logLevel: LogLevel.Warning,
      piiLoggingEnabled: false
    }
  }
};

/**
 * MSAL Instance - Required for authentication
 */
export const msalInstance = new PublicClientApplication(msalConfig);

/**
 * MSAL Guard Configuration
 * Controls how the guard behaves when protecting routes
 */
export const msalGuardConfig: MsalGuardConfiguration = {
  interactionType: InteractionType.Redirect,
  authRequest: {
    scopes: ['openid', 'profile', 'email', 'User.Read']
  },
  loginFailedRoute: '/login-failed'
};

/**
 * MSAL Interceptor Configuration
 * Automatically attaches access tokens to HTTP requests for protected resources
 */
export const msalInterceptorConfig: MsalInterceptorConfiguration = {
  interactionType: InteractionType.Redirect,
  protectedResourceMap: new Map<string, string[]>([
    // API endpoints that require authentication
    [`${environment.apiUrl}/*`, [`api://${environment.azureAd.clientId}/access_as_user`]]
  ])
};
