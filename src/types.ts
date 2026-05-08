export type UserRole = 'ADMIN' | 'ORANG_TUA';

export interface ChildData {
  id: string;
  fullName: string;
  birthDate: string;
  gender: 'L' | 'P';
  previousSchool: string;
  fatherName: string;
  motherName: string;
  address: string;
  photoBase64?: string;
  status: RegistrationStatus;
  rejectionReason?: string;
  paymentStatus: PaymentStatus;
  paymentProof?: string;
  registrationNumber: string;
}

export type RegistrationStatus = 
  | 'MENUNGGU_VERIFIKASI' 
  | 'SEDANG_DIVERIFIKASI' 
  | 'LULUS' 
  | 'TIDAK_LULUS' 
  | 'PERLU_PEMBAYARAN';

export type PaymentStatus = 
  | 'BELUM_BAYAR' 
  | 'MENUNGGU_KONFIRMASI' 
  | 'LUNAS';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  password?: string;
  role: UserRole;
  children: string[]; // Child IDs
}

export interface PaymentInfo {
  id: string;
  childId: string;
  amount: number;
  method: 'BANK_TRANSFER' | 'QRIS' | 'OFFLINE';
  proofBase64: string;
  timestamp: string;
  status: 'PENDING' | 'CONFIRMED' | 'REJECTED';
}

export interface SystemLog {
  id: string;
  timestamp: string;
  userId: string;
  action: string;
  details: string;
}

export interface SystemSettings {
  quotaTotal: number;
  academicYear: string;
  registrationStart: string;
  registrationEnd: string;
}
