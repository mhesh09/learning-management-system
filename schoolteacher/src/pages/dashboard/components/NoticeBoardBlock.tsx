import { Grid } from "@mui/material";
import React from "react";
// import Noticeboard from "./NoticeBoard";
import LearningStats from "./LearningStats";
// import { Notices, Result } from "../interfaces/main";

const NoticeBoardBlock = () => {
  return (
    <div>
      <Grid container spacing={2}>
        <Grid item md={6} xs={12}>
          {/* <Noticeboard title={title} created_at={created_at}></Noticeboard> */}
          {/* {title}
          {created_at} */}
        </Grid>
        <Grid item md={6} xs={12}>
          {/* <LearningStats></LearningStats> */}
        </Grid>
      </Grid>
    </div>
  );
};

export default NoticeBoardBlock;
