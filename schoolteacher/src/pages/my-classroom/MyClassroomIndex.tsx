import { Grid } from "@mui/material";
import AsyncLoader from "../../components/AsyncLoading";
import ClassCardItem from "../../components/ClassCardItem";
import CurriculumHeadsItem from "../../components/CurriculumHeadsItem";
import NewSectionTitle from "../../components/NewSectionTitle";
import useAxios from "../../hooks/useAxios";
import { RootObject } from "./interfaces/my-classroom";

const MyClassroomIndex = () => {
  const { loading, data } = useAxios<RootObject>("/lms/classroom/", "get");

  if (loading) return <AsyncLoader />;

  return (
    <>
      <NewSectionTitle title="CURRICULUM HEADS" />
      <Grid container spacing={2} style={{ marginTop: ".5rem" }}>
        {data?.results?.map((classroom, idx) =>
          classroom.teacher?.map((teacher, idx) => (
            <Grid item md={4} key={idx} sm={6} xs={12}>
              <CurriculumHeadsItem
                teacher={{ ...teacher }}
                subtitle={classroom?.name || ""}
              />
            </Grid>
          ))
        )}
      </Grid>
      <NewSectionTitle title="SUBJECTS" />
      <Grid container columnSpacing={{ sm: 2, md: 4, lg: 2 }}>
        {data?.results?.map((classroom, idx) => (
          <Grid
            item
            md={4}
            key={idx}
            lg={3}
            sm={6}
            xs={12}
            sx={{ marginTop: "16px" }}
          >
            <ClassCardItem classroom={classroom} />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default MyClassroomIndex;
