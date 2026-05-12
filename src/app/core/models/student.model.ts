export interface Student {
  id: string;
  name: string;
  avatar: string;
  course: string;
  tuitionStatus: 'paid' | 'unpaid';
  email: string;
  phone: string;
  joinDate: string;
}
