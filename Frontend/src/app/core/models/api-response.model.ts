export interface ApiStatus {
    status: string;
    statusCode: number;
    customMessage: string;
}

export interface ApiResponse<T> {
    status: ApiStatus;
    data: T;
    length?: number;
}

export interface ApiErrorResponse {
    status: ApiStatus;
    errorMessage: string;
}