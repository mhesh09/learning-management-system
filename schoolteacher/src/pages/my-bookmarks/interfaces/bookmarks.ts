export interface BookmarkRoot {
  count?: number;
  next?: any;
  previous?: any;
  results?: Result[];
}

export interface Result {
  id?: number;
  course_topic?: CourseTopic;
}

export interface CourseTopic {
  id?: number;
  title?: string;
  topic_content?: string;
  topic_video?: any;
  topic_video_thumbnail?: any;
  topic_progress?: TopicProgress;
  course_chapter?: CourseChapter;
  subject_chapter?:any;
  master_playlist?:string;
}

export interface TopicProgress {
  progress?: any;
  last_access_date?: any;
  video_timestamp?: any;
}

export interface CourseChapter {
  id?: number;
  title?: string;
  chapter_description?: string;
  chapter_feature_image?: any;
  course_unit?: CourseUnit;
}

export interface CourseUnit {
  id?: number;
  title?: string;
  unit_description?: string;
  unit_featured_image?: any;
  course?: Course;
}

export interface Course {
  id?: number;
  name?: string;
  language?: string;
  course_image?: CourseImage[];
}

export interface CourseImage {
  image?: string;
}
