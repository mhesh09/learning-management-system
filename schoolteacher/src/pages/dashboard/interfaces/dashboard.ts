import { AssignClass } from "./main";

export interface ProgressBlockProps{
    ongoing_course?: number;
    quiz_completed?: number;
    course_completed?: number;
    data?: string,
    value?: number
}

export interface ProfileBlockProps{
    total_achievements?: number,
    total_earned_points?: number,
    total_badges?: number,
    data?: string,
    color?: string,
    progress?: number,
    backgroundColor?: string,
    userName?: string,
    imgUrl?:string,
    email?:string,
    phoneno?:string,
    assignclass?:any,
}
