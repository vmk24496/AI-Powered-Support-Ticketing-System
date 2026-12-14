export const MESSAGES = {
    SUCCESS: 'Success',
    ERROR: 'Error',
    INTERNAL_SERVER_ERROR: 'Internal server error',
    ALL_MANDATORY_FIELDS: 'Please fill all the mandatory fields',
    INVALID_CREDENTIALS: 'Invalid Credentials',
    ACCOUNT_INACTIVE: 'Account is Inactive',
    TOO_MANY_REQUESTS: 'Too many attempts, try again later',

    // JWT
    ACCESS_DENIED: 'Access Denied',
    UNAUTHORIZED: 'Unauthorized',
    FORBIDDEN: 'Forbidden',
    ACCESS_DENIED_UNAUTHORIZED: 'Access Denied, Unauthorized',
    ACCESS_DENIED_UNAUTHORIZED_NOTOKEN: 'Access Denied, Unauthorized, No token found',
    USER_NOT_FOUND_INACTIVE: 'User not found or inactive',
    TOKEN_INVALID_EXPIRED: 'Token invalid or expired',
    REFRESH_TOKEN_INVALID: 'Refresh token invalid',
    REFRESH_TOKEN_SUCCESS: 'Refresh token success',

    // Register
    EMAIL_ALREADY_REGISTERED: 'Email is already registered',
    PHONE_ALREADY_REGISTERED: 'Phone number is already registered',
    REGISTRATION_FAILED: 'Registration failed',
    REGISTRATION_SUCCESS: 'Registration success',

    // Login
    USER_NOT_FOUND: 'User not found',
    ACCOUNT_DEACTIVATED: 'User account is deactivated',
    LOGIN_SUCCESS: 'Login success',
    LOGIN_FAILED: 'Login failed',
    LOGOUT_SUCCESS: 'Logout success',
    LOGOUT_FAILED: 'Logout failed',

    // User feature
    USERS_RETERIVED_SUCCESS: 'Users reterived success',
    USERS_RETERIVED_FAILED: 'Users reterive failed',
    USER_DETAILS_SUCCESS: 'User details reterived success',
    USER_DETAILS_FAILED: 'User details reterive failed',
    USER_DETAILS_UPDATE_SUCCESS: 'User details updated success',
    USER_DETAILS_UPDATE_FAILED: 'User details update failed',
    REQUIRED_PASSWORD_FIELDS: 'Current password and new password are required',
    INCORRECT_CURRENT_PASSWORD: 'Current password is incorrect',
    PASSWORD_CHANGED_SUCCESS: 'Password changed successfully',
    PASSWORD_CHANGED_FAILED: 'Password changes failed',
    USER_DELETED_SUCCESS: 'User deleted successfully',
    USER_DELETED_FAILED: 'User deletions failed',
    USER_DEACTIVATE_SUCCESS: 'User deactivated successfully',
    USER_DEACTIVATE_FAILED: 'User deactivate failed',
}