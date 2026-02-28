export const environment = {
  production: false,
  apiUrl: 'https://localhost:7001/api',
  
  // Azure AD / Microsoft Entra ID Configuration
  azureAd: {
    clientId: 'YOUR_CLIENT_ID',
    tenantId: 'YOUR_TENANT_ID',
    redirectUri: 'http://localhost:4200'
  }
};
