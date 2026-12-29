export interface User {
  email: string;
  full_name: string;
  institute: number;
  image:string;
  phone_number:string;
  user_type:string;
}

export interface Stat {
  total_achievements: number;
  total_earnable_achievements: number;
  total_earned_points: number;
  total_earnable_points: number;
  total_badges: number;
  total_earnable_badges: number;
}

export interface CourseLevel {
  id: number;
  level_title: string;
}

export interface Course {
  id: number;
  name: string;
  category?: any;
  progress?: number;
  description: string;
  is_featured: boolean;
  is_editors_choice: boolean;
  is_in_wishlist: boolean;
  hits: number;
  price: string;
  display_price: string;
  avg_rating?: any;
  review_count: number;
  tags: any[];
  images: { image: string }[];
  course_level: CourseLevel;
}

export interface EnrolledCourse {
  id: number;
  course: Course;
  expiry_date?: any;
}

export interface CourseStat {
  ongoing_course: number;
  total_enrolled_courses: number;
  quiz_completed: number;
  total_quiz: number;
  course_completed: number;
}

export interface LastActivity {
  id: number;
  course: Course;
  expiry_date?: any;
}

export interface Notices{
  id?: number;
  title?: string;
  created_at?: string;
}

export interface Stats{
  date?: string;
  points_collected?: number;
}

export interface LearningStat{
  month?: string;
  stats?: Stats[];
}


export interface Classroom{
  name?:string;
}

export interface AssignClass{
  classroom?:Classroom[];
}

export interface Results {
  user: User;
  stat: Stat;
  enrolled_courses: EnrolledCourse[];
  course_stat: CourseStat;
  last_activity: LastActivity[];
  notices: Notices[];
  learning_stat: LearningStat;
  assign_class?: AssignClass;
  subject_count?:string;
  video_count?:string;
  total_document_count?:string;
  unit_plan_count?:string;
  project_practice_count?:string;
  question_count?:string;
  teaching_guide_count?:string;
  curriculum_count?:string;
  teaching_method_count?:string;
  syllabus_count?:string;
  additional_resources_count?:string;
  site_time?:string,
}

export interface RootObject {
  results: Results;
}
