export enum UserRole {
  ADMIN = 'ADMIN',
  TECHNICIAN = 'TECHNICIAN'
}

export enum JobStatus {
  PENDING = 'Pending',
  IN_PROGRESS = 'In Progress',
  WAITING_PARTS = 'Waiting for Parts',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export interface Technician {
  id: string;
  name: string;
  avatar: string;
  activeJobs: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
}

export interface Vehicle {
  make: string;
  model: string;
  year: number;
  vin: string;
  licensePlate: string;
}

export interface ServiceItem {
  description: string;
  cost: number;
}

export interface Booking {
  id: string;
  customer: Customer;
  vehicle: Vehicle;
  date: string; // ISO Date string
  status: JobStatus;
  technicianId?: string;
  issueDescription: string;
  technicianNotes?: string;
  serviceItems: ServiceItem[];
  totalCost: number;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
}