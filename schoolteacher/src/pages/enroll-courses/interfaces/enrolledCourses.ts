export interface Root {
  count?: number;
  next?: any;
  previous?: any;
  results?: Result[];
}

export interface Result {
  id?: number;
  name?: string;
  category?: any;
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
  images?: { image: string }[];
  course_level?: CourseLevel;
  progress?: number;
  classroom?:string;
  subject_image?:string;
  color?:string;
  total_videos?:number,
  duration?:string,
  subject_progress?:number,
}

export interface CourseLevel {
  id?: number;
  level_title?: string;
  description?: string;
}
