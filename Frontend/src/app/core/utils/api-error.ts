import { HttpErrorResponse } from "@angular/common/http";
import { ApiErrorResponse } from "@core/models/api-response.model";

export interface ApiErrorInfo { 
    title: string; 
    message: string; 
}

export const getApiError = (err: unknown, fallbackTitle = 'Something went wrong'): ApiErrorInfo => {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) {
      return { title: 'Network error', message: 'Cannot reach the server. Please try again.' };
    }
    const body = err.error as Partial<ApiErrorResponse> | null;
    const title = body?.status?.customMessage ?? fallbackTitle;
    const message = body?.errorMessage ?? '';

    return { title, message: message === title ? '' : message };
  }
  
  return { title: fallbackTitle, message: '' };
};