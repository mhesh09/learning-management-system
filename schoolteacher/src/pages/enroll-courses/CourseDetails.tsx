import { AccessTime, Person, Quiz, School } from "@mui/icons-material";
import {
  Box,
  Card,
  CardContent,
  Divider,
  Grid,
  Typography,
} from "@mui/material";
import Accordion1 from "./components/Accordian";
import CourseInfoBadge from "./components/CourseInfoBadge";

const CourseDetails = () => {
  return (
    <>
      <div style={{ position: "relative", marginBottom: "20px" }}>
        <img
          src="/lms/assets/course-detail.png"
          alt="course detail"
          style={{ width: "100%", height: "450px", objectFit: "cover" }}
        />
        <span
          style={{
            position: "absolute",
            top: 15,
            left: 0,
            padding: "5px 10px",
            backgroundColor: "#005387",
            color: "#fff",
            borderBottomRightRadius: 5,
            borderTopRightRadius: 5,
          }}
        >
          Categories: Math
        </span>
      </div>
      <Typography
        variant="h4"
        gutterBottom
        component="div"
        sx={{
          typography: { xs: "h5", md: "h4" },
          marginBottom: "1.5rem",
        }}
      >
        Grade 1 Sajilo Sikshya Mathmatics
      </Typography>
      <Grid
        columnGap={5}
        container
        rowGap={2}
        justifyContent={{
          sm: "center",
          xs: "center",
          md: "center",
          lg: "start",
        }}
      >
        <CourseInfoBadge
          icon={<Person />}
          title="Instructor"
          subtitle="Pratima Chapagai"
        />
        <CourseInfoBadge
          icon={<AccessTime />}
          title="Course Duration"
          subtitle="18h 14m"
        />
        <CourseInfoBadge icon={<Quiz />} title="MCQ Test" subtitle="230" />
        <CourseInfoBadge
          icon={<School />}
          title="Enrollment"
          subtitle="230 Learners Enrolled"
        />
      </Grid>
      <Typography
        variant="h5"
        gutterBottom
        component="div"
        style={{ color: "#005387", fontWeight: "bold", marginTop: "1.4rem" }}
      >
        Course Description
      </Typography>
      <Divider />
      <p>
        The major focus of this course curriculum is on language skills viz.,
        listening, speaking, reading and writing. However, the contents are
        based on different themes. The table below suggests the theme wise
        adjustment in the contents.
      </p>
      <Box sx={{ margin: "3rem" }} />
      <Box
        sx={{
          backgroundColor: "#F2B90C",
          padding: "1rem",
          fontWeight: "500",
          borderRadius: "7px",
        }}
      >
        Course Curriculum
      </Box>
      <p>
        The major focus of this course curriculum is on language skills viz.,
        listening, speaking, reading and writing. However, the contents are
        based on different themes. The table below suggests the theme wise
        adjustment in the contents.
      </p>
      <Card>
        <CardContent>
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            sx={{ marginBottom: "20px" }}
          >
            <span
              style={{ textDecoration: "underline", textUnderlineOffset: 10 }}
            >
              St
            </span>
            art Learning
          </Typography>
          <Accordion1 />
        </CardContent>
      </Card>
    </>
  );
};

export default CourseDetails;
