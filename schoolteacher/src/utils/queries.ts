import axios from "axios";
import { RootDashboard } from "../pages/dashboard/interfaces/dashboard-model";
import { Root } from "../pages/enroll-courses/interfaces/enrolledCourses";
import { axiosConfig, axiosConfigMultiPart, EventType } from "./constants";

interface UserData{
    email:string;
    password:string;
}

export const attemptlogin = async(userData:UserData) => {
    const response = await axios.post(`login/`,userData,axiosConfig);
    return response
}

export const getUsersData = async () => {
  const { data } = await axios.get<RootDashboard>(
    "/lms/dashboard/",
    axiosConfig
  );
  return data;
};


export const getUsersInfo = async() => {
  const {data} = await axios.get("/user/info/",axiosConfig);
  // console.log(data);
  return data;
}

export const getQuickStatInfo = async() => {
  const {data} = await axios.get("/subject/quick/stat/",axiosConfig);
  // console.log(data);
  return data;
}


// export const getClassroomData = async (id: string | undefined) => {
//   const { data } = await axios.get<ClassroomDetailRoot>(
//     `/lms/classroom/${id}/`
//   );
//   return data;
// };
// const { loading, data } = useAxios<BookmarkRoot>("/lms/bookmarks/");
// const { loading, data } = useAxios<Root>("/lms/enrolled/courses/");

export const getEnrolledSubjects = async (className?:string|null ) => {
  const { data } = await axios.get<Root>(`/lms/enrolled/subjects/?classname=${className}`, axiosConfig);
  return data;
};

export const getMyBookmarks = async () => {
  const { data } = await axios.get<Root>("/lms/bookmarks/", axiosConfig);
  return data;
};

export interface ActivityLogPayload {
  event_type: EventType;
  entity_type?: string;
  entity_id?: string;
  metadata?: Record<string, any>;
}

export interface VideoProgressPayload{
  video_id: number;
  watched_seconds: number;
  total_duration: number;
}

export interface FeedbackPayload{
  content_object_type: string;
  target_type:string;
  object_id: number;
  rating: number;
  comment?: string;
}

export const userInfo = async (data:any) => {
  try {
    await axios.patch("user/info/", data, axiosConfigMultiPart);
  } catch (error) {
    console.error("Activity log failed", error);
  }
};

export const logActivity = async (data: ActivityLogPayload) => {
  try {
    await axios.post("activity/log/create/", data, axiosConfig);
  } catch (error) {
    console.error("Activity log failed", error);
  }
};

export const videoProgressUpdate = async(data: VideoProgressPayload) => {
  try{
    await axios.patch("video/progress/update/", data, axiosConfig);
  }catch(error){
    console.error("video Progress Update failed", error);
  }
}

export const feedbackCreate = async(data:FeedbackPayload) => {
  try{
    await axios.post("feedback/create/", data, axiosConfig);
  }catch(error){
    console.error("Feedback Create Failed", error);
  }
}

