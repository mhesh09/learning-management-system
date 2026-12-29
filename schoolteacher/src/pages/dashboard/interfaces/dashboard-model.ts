export interface RootDashboard {
  results?: Results;
}

export interface Results {
  user?: User;
  stat?: Stat;
  enrolled_courses?: EnrolledCourse[];
  course_stat?: CourseStat;
  last_activity?: LastActivity[];
}

export interface User {
  email?: string;
  full_name?: string;
  institute?: number;
  image?:string;
}

export interface Stat {
  total_achievements?: number;
  total_earnable_achievements?: number;
  total_earned_points?: number;
  total_earnable_points?: number;
  total_badges?: number;
  total_earnable_badges?: number;
}

export interface EnrolledCourse {
  id?: number;
  course?: Course;
  expiry_date?: any;
}

export interface Course {
  id?: number;
  name?: string;
  category?: Category;
  description?: string;
  is_featured?: boolean;
  is_editors_choice?: boolean;
  is_in_wishlist?: boolean;
  is_in_cart?: boolean;
  is_enrolled?: boolean;
  hits?: number;
  price?: string;
  display_price?: string;
  avg_rating?: any;
  review_count?: number;
  tags?: string[];
  images?: Image[];
  course_level?: CourseLevel;
  progress?: number;
}

export interface Category {
  id?: number;
  title?: string;
  slug?: string;
  description?: string;
  image?: any;
}

export interface Image {
  image?: string;
}

export interface CourseLevel {
  id?: number;
  level_title?: string;
  description?: string;
}

export interface CourseStat {
  ongoing_course?: number;
  total_enrolled_courses?: number;
  quiz_completed?: number;
  total_quiz?: number;
  course_completed?: number;
}

export interface LastActivity {
  id?: number;
  course?: Course2;
  expiry_date?: any;
}

export interface Course2 {
  id?: number;
  name?: string;
  category?: Category2;
  description?: string;
  is_featured?: boolean;
  is_editors_choice?: boolean;
  is_in_wishlist?: boolean;
  is_in_cart?: boolean;
  is_enrolled?: boolean;
  hits?: number;
  price?: string;
  display_price?: string;
  avg_rating?: any;
  review_count?: number;
  tags?: string[];
  images?: Image2[];
  course_level?: CourseLevel2;
  progress?: number;
}

export interface Category2 {
  id?: number;
  title?: string;
  slug?: string;
  description?: string;
  image?: any;
}

export interface Image2 {
  image?: string;
}

export interface CourseLevel2 {
  id?: number;
  level_title?: string;
  description?: string;
}
