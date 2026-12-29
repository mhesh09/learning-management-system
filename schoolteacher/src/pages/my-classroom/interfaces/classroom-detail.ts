export interface ClassroomDetail {
  id?: number;
  name?: string;
  description?: string;
  classroom_code?: string;
  teacher?: Teacher[];
  schedule?: any[];
  discussion?: Discussion[];
  subject?: Subject;
}

export interface Teacher {
  id?: number;
  address?: string;
  gender?: string;
  city?: string;
  state?: string;
  dob?: any;
  blood_group?: any;
  full_name?: string;
  country?: string;
  image?: any;
  designation?: any;
  email?: string;
}

export interface Discussion {
  id?: number;
  classroom?: number;
  message?: string;
  user?: User;
  created_at?: string;
  replies?: Reply[];
}

export interface Reply {
  id?: number;
  classroom?: number;
  message?: string;
  user?: {
    id?: number;
    classroom?: number;
    message?: string;
    user?: User;
    created_at?: string;
  };
  created_at?: string;
  replies?: Reply[];
}

export interface User {
  email?: string;
  full_name?: string;
  institute?: number;
}

export interface Subject {
  id?: number;
  name?: string;
  description?: string;
  color?: any;
  icon?: any;
}
