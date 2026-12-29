export interface Root {
  id?: number;
  name?: string;
  category?: any;
  language?: string;
  lessons?: number;
  has_certificate?: boolean;
  is_in_wishlist?: boolean;
  is_in_cart?: boolean;
  is_enrolled?: boolean;
  description?: string;
  review_count?: number;
  avg_rating?: any;
  is_featured?: boolean;
  is_editors_choice?: boolean;
  display_price?: string;
  instructor?: string;
  duration?: string;
  total_mcqs?: number;
  slug?: string;
  price?: string;
  hits?: number;
  images?: Image[];
  rating_split?: RatingSplit;
  tags?: string[];
  reviews?: any[];
  course_unit?: CourseUnit[];
  subject_unit?:SubjectUnit[];
  subject_image?:string;
  classroom?:string;
  year?:string;
  popular_course?: any[];
  user_also_bought?: any[];
  course_quiz?: any[];
  quiz?: Quiz;
  quiz_id?: number;
  results?:any[];
  totalchapters?:string,
  subject_progress?:number,
}

export interface Quiz{
  quiz_id?: number;
  title?: string
  question_count?: number;
}

export interface Image {
  image?: string;
}

export interface RatingSplit {
  "1"?: number;
  "2"?: number;
  "3"?: number;
  "4"?: number;
  "5"?: number;
}

export interface QuizUnit{
  quiz_id?: number;
  title?: string;
}

export interface CourseUnit {
  title?: string;
  unit_description?: string;
  unit_featured_image?: any;
  course_chapter?: CourseChapter[];
  quiz?: QuizUnit;
}

export interface SubjectUnit {
  title?:string;
  unit_description?:string;
  subject_chapter?: SubjectChapter[];
}

export interface SubjectChapter {
  id: number;
  title?: string;
  chapter_description?: string;
  subject_topic?: SubjectTopic[];
}

export interface SubjectTopic{
  id?:number;
  title?:string;
  topic_content?:string;
  instructor?:string;
  topic_video?:string;
  topic_video_thumbnail?:any;
  completed?:string;
  duration?:string;
}

export interface QuizChapter{
  quiz_id?: number;
  title?: string
}

export interface CourseChapter {
  id?: number;
  title?: string;
  chapter_description?: string;
  chapter_feature_image?: any;
  course_topic?: CourseTopic[];
  quiz?: QuizChapter;
  subject_topic?:CourseTopic[];
}

export interface CourseTopic {
  id?: number;
  title?: string;
  topic_content?: string;
  topic_video?: string;
  topic_video_thumbnail?: any;
  topic_progress?: any[];
  master_playlist?:string;
  video_url?:string;
  completed?:string;
}

export interface QuizTopic{
  id?: number;
  title?: string;
  question_count?: number;
  description?: string;
}
