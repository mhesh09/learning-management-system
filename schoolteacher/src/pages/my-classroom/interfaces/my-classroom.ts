export interface RootObject {
  count?: number;
  next?: any;
  previous?: any;
  results?: Result[];
}

export interface Result {
  id?: number;
  name?: string;
  description?: string;
  classroom_code?: string;
  teacher?: Teacher[];
  schedule?: Schedule[];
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

export interface Schedule {
  id?: number;
  start_time?: string;
  end_time?: string;
}

export interface Subject {
  id?: number;
  name?: string;
  description?: string;
  color?: any;
  icon?: any;
}
