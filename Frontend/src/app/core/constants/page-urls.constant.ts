export const PAGE_URL = {
  AUTH: {
    LOGIN: 'auth/login',
    REGISTER: 'auth/register',
    FORGOT_PASSWORD: 'auth/forgot-password',
  },

  ERRORS: {
    UNAUTHORIZED: 'unauthorized',
  },

  HOME: {
    DASHBOARD: 'dashboard',
  },

  TICKETS: {
    LIST: 'tickets',
    CREATE: 'tickets/new'
  },

} as const;
