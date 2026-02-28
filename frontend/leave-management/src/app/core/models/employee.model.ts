export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  fullName: string;
  createdAt: Date;
}

export interface CreateEmployee {
  firstName: string;
  lastName: string;
  email: string;
  department: string;
}

export interface UpdateEmployee {
  firstName: string;
  lastName: string;
  email: string;
  department: string;
}
