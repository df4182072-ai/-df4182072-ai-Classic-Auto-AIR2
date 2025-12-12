import { Booking, JobStatus, Technician } from '../types';

export const TECHNICIANS: Technician[] = [
  { id: 't1', name: 'Mike Anderson', avatar: 'https://picsum.photos/id/1005/100/100', activeJobs: 2 },
  { id: 't2', name: 'Sarah Jenkins', avatar: 'https://picsum.photos/id/1027/100/100', activeJobs: 1 },
  { id: 't3', name: 'David Miller', avatar: 'https://picsum.photos/id/1012/100/100', activeJobs: 0 },
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'B-2023-001',
    customer: {
      id: 'c1',
      name: 'John Doe',
      phone: '(555) 123-4567',
      email: 'john.doe@example.com',
      address: '123 Maple Ave, Springfield'
    },
    vehicle: {
      make: 'Ford',
      model: 'Mustang',
      year: 1967,
      vin: '1F02C100001',
      licensePlate: 'CLA-551'
    },
    date: '2023-10-24',
    status: JobStatus.COMPLETED,
    technicianId: 't1',
    issueDescription: 'AC blowing warm air at idle.',
    technicianNotes: 'Replaced compressor clutch and recharged system with R134a.',
    serviceItems: [
      { description: 'Diagnostic Fee', cost: 89.00 },
      { description: 'Compressor Clutch Replacement', cost: 250.00 },
      { description: 'Refrigerant Recharge', cost: 120.00 }
    ],
    totalCost: 459.00
  },
  {
    id: 'B-2023-042',
    customer: {
      id: 'c2',
      name: 'Alice Smith',
      phone: '(555) 987-6543',
      email: 'alice.s@example.com',
      address: '45 Oak Lane, Shelbyville'
    },
    vehicle: {
      make: 'Chevrolet',
      model: 'Camaro',
      year: 2018,
      vin: '1G1FA1R123456',
      licensePlate: 'SPD-DEM'
    },
    date: '2023-10-26',
    status: JobStatus.IN_PROGRESS,
    technicianId: 't2',
    issueDescription: 'Strange noise when AC is turned on.',
    technicianNotes: 'Investigating blower motor assembly.',
    serviceItems: [
      { description: 'Diagnostic Fee', cost: 89.00 }
    ],
    totalCost: 89.00
  },
  {
    id: 'B-2023-045',
    customer: {
      id: 'c3',
      name: 'Robert Brown',
      phone: '(555) 456-7890',
      email: 'rbrown@example.com',
      address: '789 Pine St, Capital City'
    },
    vehicle: {
      make: 'Toyota',
      model: 'Camry',
      year: 2015,
      vin: '4T1BF1FK123456',
      licensePlate: 'REL-IAB'
    },
    date: '2023-10-27',
    status: JobStatus.PENDING,
    technicianId: undefined,
    issueDescription: 'No airflow from vents.',
    serviceItems: [],
    totalCost: 0
  },
  {
    id: 'B-2023-048',
    customer: {
      id: 'c4',
      name: 'Emily Davis',
      phone: '(555) 222-3333',
      email: 'emily.d@example.com',
      address: '321 Elm St, Springfield'
    },
    vehicle: {
      make: 'Honda',
      model: 'CR-V',
      year: 2020,
      vin: '5J6RW1H123456',
      licensePlate: 'FAM-ILY'
    },
    date: '2023-10-27',
    status: JobStatus.WAITING_PARTS,
    technicianId: 't1',
    issueDescription: 'Intermittent cooling.',
    technicianNotes: 'Leak detected in condenser. Ordered replacement part.',
    serviceItems: [
      { description: 'Diagnostic Fee', cost: 89.00 }
    ],
    totalCost: 89.00
  }
];