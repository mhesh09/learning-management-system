import { Box, Grid } from "@mui/material";
import { useQuery } from "react-query";
import AsyncLoader from "../../components/AsyncLoading";
import NewSectionTitle from "../../components/NewSectionTitle";
import { getEnrolledSubjects } from "../../utils/queries";
import CourseProgress from "./components/CourseProgress";
import { useParams } from "react-router-dom";
import useAxios from "../../hooks/useAxios";
import { Root } from "./interfaces/courseStart";
// import CoursesTabs from "./partials/CoursesTabs";

const EnrollCoursesSearch = () => {
  // const [value, setValue] = useState(0);
  const { coursename } = useParams();
  const { loading, data } = useAxios<Root>(`/lms/enrolled/subjects/search/${coursename}/`, "get");

  if (loading) return <AsyncLoader />;

  // console.log(data?.results);

  return (
    <>
      <Grid container justifyContent="space-between" alignItems="center">
        <Grid item>
          <NewSectionTitle title="My Courses" />
        </Grid>
      </Grid>

      <Box sx={{ marginBottom: "1rem" }} />
      
      <Grid container spacing={1} >
      {data?.results?.map((e, idx) => (
      <Grid item key={idx} xs={12} sm={6} md={4}>
      <CourseProgress course={e} key={idx} />
      </Grid>
      ))}
      </Grid>
    </>
  );
};

export default EnrollCoursesSearch;
