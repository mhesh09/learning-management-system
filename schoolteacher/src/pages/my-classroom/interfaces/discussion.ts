export interface Root {
  count?: number;
  next?: any;
  previous?: any;
  results?: Result[];
}

export interface Result {
  id?: number;
  subject?: number;
  message?: string;
  user?: User;
  created_at?: string;
  replies?: Reply[];
}

export interface User {
  email?: string;
  full_name?: string;
  institute?: number;
}

export interface Reply {
  id?: number;
  subject?: number;
  message?: string;
  user?: User2;
  created_at?: string;
  replies?: any[];
}

export interface User2 {
  email?: string;
  full_name?: string;
  institute?: number;
}
