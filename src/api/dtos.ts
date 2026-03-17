// Authentication DTOs
export interface LoginRequestDto {
    email: string;
    password: string;
}

export interface LoginResponseDto {
    access_token: string;
}

export interface UserDto {
    id: string;
    email: string;
    name: string;
    phone_number: string;
    position: string;
    photo_url: string;
    role: 'EMPLOYEE' | 'HRD';
}

// Profile DTOs
export interface UpdateProfileDto {
    phone_number?: string;
    password?: string;
    photo_url?: string;
}

// Attendance DTOs
export interface AttendanceDto {
    id: string;
    user_id: string;
    check_in: string | null;
    check_out: string | null;
    status: 'PRESENT' | 'LEAVE' | 'ABSENT';
    created_at: string;
}

export interface AttendanceSummaryFilterDto {
    from: string;
    to: string;
}

// Employee Management DTOs
export interface EmployeeDto {
    id: string;
    name: string;
    email: string;
    position: string;
    phone_number: string;
    role: 'EMPLOYEE' | 'HRD';
    photo_url: string;
    created_at: string;
}

export interface CreateEmployeeDto {
    name: string;
    email: string;
    position: string;
    phone_number: string;
    password: string;
    role: 'EMPLOYEE' | 'HRD';
}

export interface UpdateEmployeeDto {
    name?: string;
    position?: string;
    phone_number?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
