import { useParams } from "react-router-dom";
import AsyncLoader from "../../components/AsyncLoading";
import useAxios from "../../hooks/useAxios";
import CourseLayout from "../../layouts/CourseLayout";
import CourseStart from "./CourseStart";

import { CourseTopic, Root } from "./interfaces/courseStart";

const Course = () => {
  const { id } = useParams();
  const { loading, data } = useAxios<Root>(`/subjects/${id}/`, "get");

  if (loading) return <AsyncLoader />;

  function getChapterContents() {
    const contents: CourseTopic[] = [];
    if (data) {
      data.subject_unit?.forEach((unit) =>
        unit.subject_chapter?.forEach((chapter) =>
          contents.push(chapter)
        )
      );
    }
    return contents;
  }


  function getContents() {
    const contents: CourseTopic[] = [];
    if (data) {
      data.subject_unit?.forEach((unit) =>
        unit.subject_chapter?.forEach((chapter) =>
          chapter.subject_topic?.forEach((e) => contents.push(e))
        )
      );
    }
    return contents;
  }

  return (
    <CourseLayout data={data!}>
      <CourseStart contents={getContents()} chaptercontents={getChapterContents()}  coursedata={data}  />
    </CourseLayout>
  );
};

export default Course;
