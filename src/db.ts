import { User, ChildData, SystemSettings, SystemLog, PaymentInfo } from './types';

const DB_KEYS = {
  USERS: 'ppdb_users',
  STUDENTS: 'ppdb_students',
  PAYMENTS: 'ppdb_payments',
  LOGS: 'ppdb_logs',
  SETTINGS: 'ppdb_settings',
};

export const getDB = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

export const saveDB = <T>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const seedData = () => {
  const settings = getDB<SystemSettings | null>(DB_KEYS.SETTINGS, null);
  
  if (!settings) {
    // Initial Settings
    saveDB(DB_KEYS.SETTINGS, {
      quotaTotal: 100,
      academicYear: '2024/2025',
      registrationStart: '2024-05-01',
      registrationEnd: '2024-06-30',
    });

    // Initial Admin
    const admin: User = {
      id: 'admin-1',
      fullName: 'Admin Sekolah',
      email: 'admin@sd.sch.id',
      phone: '08123456789',
      password: 'Admin123!',
      role: 'ADMIN',
      children: [],
    };
    saveDB(DB_KEYS.USERS, [admin]);

    // Initial Dummy Data
    const dummyStudents: ChildData[] = [
      {
        id: 'std-1',
        fullName: 'Budi Santoso',
        birthDate: '2017-05-15',
        gender: 'L',
        previousSchool: 'TK AISYIYAH 1',
        fatherName: 'Agus Santoso',
        motherName: 'Siti Aminah',
        address: 'Jl. Melati No. 12, Jakarta',
        registrationNumber: 'PPDB2024001',
        status: 'MENUNGGU_VERIFIKASI',
        paymentStatus: 'BELUM_BAYAR',
      },
      {
        id: 'std-2',
        fullName: 'Ani Wijaya',
        birthDate: '2018-02-10',
        gender: 'P',
        previousSchool: 'TK PERTIWI',
        fatherName: 'Bambang Wijaya',
        motherName: 'Lestari',
        address: 'Jl. Mawar No. 5, Jakarta',
        registrationNumber: 'PPDB2024002',
        status: 'SEDANG_DIVERIFIKASI',
        paymentStatus: 'BELUM_BAYAR',
      },
      {
        id: 'std-3',
        fullName: 'Dedi Kurniawan',
        birthDate: '2017-11-20',
        gender: 'L',
        previousSchool: 'PAUD CERIA',
        fatherName: 'Eko Kurniawan',
        motherName: 'Ratna',
        address: 'Jl. Anggrek No. 8, Jakarta',
        registrationNumber: 'PPDB2024003',
        status: 'LULUS',
        paymentStatus: 'MENUNGGU_KONFIRMASI',
      }
    ];
    saveDB(DB_KEYS.STUDENTS, dummyStudents);
    
    // Assign dummy students to a dummy parent
    const dummyParent: User = {
      id: 'parent-1',
      fullName: 'Agus Santoso',
      email: 'agus@gmail.com',
      phone: '08987654321',
      password: 'Parent123!',
      role: 'ORANG_TUA',
      children: ['std-1'],
    };
    const currentUsers = getDB<User[]>(DB_KEYS.USERS, []);
    saveDB(DB_KEYS.USERS, [...currentUsers, dummyParent]);

    saveDB(DB_KEYS.PAYMENTS, []);
    saveDB(DB_KEYS.LOGS, [
      {
        id: 'log-1',
        timestamp: new Date().toISOString(),
        userId: 'system',
        action: 'INITIAL_SEED',
        details: 'Sistem berhasil diinisialisasi',
      }
    ]);
  }
};

export const DB = {
  getUsers: () => getDB<User[]>(DB_KEYS.USERS, []),
  setUsers: (users: User[]) => saveDB(DB_KEYS.USERS, users),
  
  getStudents: () => getDB<ChildData[]>(DB_KEYS.STUDENTS, []),
  setStudents: (students: ChildData[]) => saveDB(DB_KEYS.STUDENTS, students),
  
  getPayments: () => getDB<PaymentInfo[]>(DB_KEYS.PAYMENTS, []),
  setPayments: (payments: PaymentInfo[]) => saveDB(DB_KEYS.PAYMENTS, payments),
  
  getSettings: () => getDB<SystemSettings>(DB_KEYS.SETTINGS, { 
    quotaTotal: 100, 
    academicYear: '2024/2025',
    registrationStart: '',
    registrationEnd: ''
  }),
  setSettings: (settings: SystemSettings) => saveDB(DB_KEYS.SETTINGS, settings),
  
  getLogs: () => getDB<SystemLog[]>(DB_KEYS.LOGS, []),
  addLog: (log: Omit<SystemLog, 'id' | 'timestamp'>) => {
    const logs = getDB<SystemLog[]>(DB_KEYS.LOGS, []);
    const newLog: SystemLog = {
      ...log,
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    saveDB(DB_KEYS.LOGS, [newLog, ...logs]);
  }
};
