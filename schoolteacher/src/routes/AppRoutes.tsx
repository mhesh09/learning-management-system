import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/dashboard/Dashboard";
import EnrollCoursesIndex from "../pages/enroll-courses/EnrollCoursesIndex";
import Explore from "../pages/explore/Explore";
import MyBookmarks from "../pages/my-bookmarks/MyBookmarks";
import MyClassroomIndex from "../pages/my-classroom/MyClassroomIndex";
import MyClassroomDetail from "../pages/my-classroom/MyClassroomDetail";
import CourseDetails from "../pages/enroll-courses/CourseDetails";
import Curriculum from "../pages/curriculum/curriculum";
import { ToastContainer } from "react-toastify";
import Course from "../pages/enroll-courses/Course";
import { QueryClient, QueryClientProvider } from "react-query";
import Quiz from "../pages/enroll-courses/Quiz";
import React from "react";
import LoginForm from "../pages/login/login";
import ForgotPassword from "../pages/forgetpassword/forgetpassword";
import SendMailForgetPassword from "../pages/forgetpassword/sendmailforgetpassword";
import EnrollCoursesSearch from "../pages/enroll-courses/EnrollCourseSearch";
import FeedbackWidget from "../components/FeedBackForm";
import CourseDetailsPage from "../pages/enroll-courses/CourseDetailPage";
import CoursePlayer from "../layouts/SessionCourseLayout";
import DocumentLibrary from "../pages/curriculum/new_design_curriculum";
import LoginPage from "../pages/login/loginPage";
import ProfileEditPage from "../pages/user/userprofile_edit";
import UserProfile from "../pages/user/userprofile";


// const MainLayout = React.lazy(() => import("../layouts/MainLayout"));
// const About = React.lazy(() => import("./components/About"));


// React Query is a powerful data-fetching and state-management library for React
// It simplifies fetching, caching, synchronizing, and updating server state in React 
// applications.

const queryClient = new QueryClient();

const AppRoutes = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        {/* <React.Suspense fallback={<p>Loading page...</p>}> */}
        <Route index element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/forgot/password" element={<ForgotPassword />} />
        <Route path="/send/mail/forgot/password" element={<SendMailForgetPassword />} />
        <Route
          path="/dashboard"
          element={<MainLayout>
            <Dashboard />
          </MainLayout>} />
        <Route
          path="/curriculum"
          element={<MainLayout>
            <DocumentLibrary />
            {/* <Curriculum /> */}
          </MainLayout>} />

        <Route
          path="/enroll-courses/:id/detail"
          element={<MainLayout>
            <CourseDetailsPage />
          </MainLayout>} />

        <Route
          path="/enroll-courses/player/:id/start/"
          element={<CoursePlayer />} />

        <Route
          path="/enroll-courses/"
          element={<MainLayout>
            <EnrollCoursesIndex />
          </MainLayout>} />
        <Route
          path="/enroll-courses/:coursename"
          element={<MainLayout>
            <EnrollCoursesSearch />
          </MainLayout>} />
        <Route
          path="/my-bookmarks"
          element={<MainLayout>
            <MyBookmarks />
          </MainLayout>} />
        <Route
          path="/user/profile/"
          element={<MainLayout>
            <UserProfile />
          </MainLayout>} />
        <Route
          path="/user/profile/edit/"
          element={<MainLayout>
            <ProfileEditPage />
          </MainLayout>} />
        <Route
          path="*"
          element={<Navigate to="/login" replace />} />

        {/* </React.Suspense> */}
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  </QueryClientProvider>
);

export default AppRoutes;
