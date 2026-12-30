
export interface User {
  id: string;
  username: string;
  email: string;
  password?: string;
  role: 'admin' | 'employee';
}

export interface AttendanceRecord {
  month: string;
  present: number;
  absent: number;
  totalWorkingDays: number;
}

export interface Employee {
  id: string;
  fullName: string;
  email: string;
  position: string;
  monthlyIncome: number;
  dateJoined: string;
  status?: 'Active' | 'On Leave' | 'Terminated';
  password?: string;
  attendance?: AttendanceRecord[];
  currentMonthLeaves: number;
  role?: 'admin' | 'employee';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface AppSettings {
  monthlyBudget: number;
  taxRate: number;
  currency: 'INR' | 'USD' | 'EUR';
}
