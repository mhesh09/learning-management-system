import { Grid } from "@mui/material";
import { useQuery } from "react-query";
import AsyncLoader from "../../components/AsyncLoading";
import NewSectionTitle from "../../components/NewSectionTitle";
import { getMyBookmarks } from "../../utils/queries";
import BookmarkCard from "./components/BookmarkCard";

const MyBookmarks = () => {
  // const { loading, data } = useAxios<BookmarkRoot>("/lms/bookmarks/");
  const { isLoading, data } = useQuery("enrolled-courses", getMyBookmarks);

  if (isLoading) return <AsyncLoader />;

  return (
    <>
      <NewSectionTitle
        title="My Bookmarks"
        subtitle="Things I'm curious about"
      />
      <div style={{ display: "flex", alignItems: "center", margin: "1rem 0" }}>
        <Grid
          container
          spacing={3}
        >
          {data?.results?.map((result, idx) => (
            <Grid item key={idx} xs={12} sm={6} md={4}>
              <BookmarkCard result={result} />
            </Grid>
          ))}
        </Grid>
      </div>
      {/* <NewSectionTitle title="Explore" subtitle="Things you may like" />
      <div style={{ display: "flex", alignItems: "center", margin: "1rem 0" }}>
        <Grid
          container
          columnSpacing={{ sm: 2, md: 4 }}
          rowSpacing={{ md: 4, sm: 2, xs: 2 }}
        >
          {data?.results?.map((_) => (
            <Grid item lg={3} md={4} sm={6} xs={12}>
              <ExploreCard />
            </Grid>
          ))}
        </Grid>
      </div> */}
    </>
  );
};

export default MyBookmarks;
