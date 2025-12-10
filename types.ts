export interface User{ id:string; name:string; role:string; employeeCode:string; password:string; }
export interface LeaveRequest{ id:string; userId:string; userName:string;}
export interface DailyLog{ id:string; userId:string; }
export type UserRole='ADMIN'|'EMPLOYEE';
export enum LeaveStatus{ PENDING='PENDING'}
export interface AttendanceRecord{ id:string; userId:string; }
export interface Payslip{ id:string; userId:string; }
export interface ExpenseRequest{ id:string; userId:string; userName:string; }
export enum ExpenseStatus{ PENDING='PENDING'}