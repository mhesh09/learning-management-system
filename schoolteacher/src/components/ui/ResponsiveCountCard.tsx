import React from "react";
import { createStyles, makeStyles } from "@mui/styles";
// import StatisticsCountCard from "./StatisticsCountCard";
import { Avatar, Card, Grid, Theme, Typography } from "@mui/material";
import { CourseStat } from "../../pages/dashboard/interfaces/main";

interface Props {
  stats?: CourseStat;
  imageUrl: string;
  altText: string;
}

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    root: {
      flexGrow: 1,
    },
    cardContainer: {
      padding: theme.spacing(2),
      [theme.breakpoints.down("xs")]: {
        width: "100%",
      },
      [theme.breakpoints.up("md")]: {
        width: "33.33%",
      },
    },
  })
);

const ResponsiveBlock: React.FC<Props> = ({ stats, imageUrl, altText }) => {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      {/* <Grid container spacing={3}>
        <Grid item className={classes.cardContainer}>
          <StatisticsCountCard
            count={stats?.total_enrolled_courses || 0}
            subtitle="Total Enrolled"
          />
        </Grid>
        <Grid item className={classes.cardContainer}>
          <StatisticsCountCard count={10} subtitle="Total Classes" />
        </Grid>
        <Grid item className={classes.cardContainer}>
          <StatisticsCountCard count={15} subtitle="Total Bookmarks" />
        </Grid>
      </Grid> */}
      <Card variant="outlined">
        <Typography
          variant="h5"
          style={{ color: "#005387", fontWeight: "bold", marginTop: "1rem" }}
        >
          John Kumar Singh
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={6} md={4}>
            <Avatar alt={altText} src={imageUrl}></Avatar>
          </Grid>
          <Grid item xs={6} md={8}>
            Pandey
          </Grid>
        </Grid>
      </Card>
    </div>
  );
};

export default ResponsiveBlock;
