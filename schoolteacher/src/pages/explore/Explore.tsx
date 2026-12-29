import { Tune } from "@mui/icons-material";
import { Box, Grid, Pagination } from "@mui/material";
import NewSectionTitle from "../../components/NewSectionTitle";
import ExploreCard from "../my-bookmarks/components/ExploreCard";
import FilterSection from "./components/FilterSection";
import RangeSlider from "./components/RangeSlider";

const Explore = () => {
  return (
    <>
      <NewSectionTitle
        title="Explore"
        subtitle="Over 400+ courses to choose from"
      />
      <Box sx={{ marginBottom: "1.5rem" }} />
      <Grid container justifyContent="space-between">
        <Grid item container md={3}>
          <div
            style={{
              minHeight: "420px",
              backgroundColor: "#F2F2F1",
              width: "100%",
              padding: "2rem",
              marginRight: "10px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <Tune color="secondary" />
              <span
                style={{
                  fontWeight: 500,
                  fontSize: 20,
                  marginLeft: 10,
                  color: "#005387",
                }}
              >
                Filters
              </span>
            </div>
            <RangeSlider />
            <FilterSection
              title="Course Type"
              labels={[
                "Academic",
                "Non Academic",
                "Entertainment",
                "Playroom",
                "Extracurricular Course",
              ]}
            />
            <FilterSection
              title="Subjects"
              labels={["English", "Nepali", "Mathematics", "Nursery Rhymes"]}
            />
            <FilterSection
              title="Course Level"
              labels={["Level 1", "Level 2", "Level 3"]}
            />
          </div>
        </Grid>
        <Grid item container md={9}>
          {[1, 2, 3, 4, 5, 6].map((e) => (
            <Grid key={e} item md={3} lg={4} xs={12}>
              <ExploreCard />
            </Grid>
          ))}
          <Pagination
            count={10}
            variant="outlined"
            shape="rounded"
            color="secondary"
          />
        </Grid>
      </Grid>
    </>
  );
};

export default Explore;
