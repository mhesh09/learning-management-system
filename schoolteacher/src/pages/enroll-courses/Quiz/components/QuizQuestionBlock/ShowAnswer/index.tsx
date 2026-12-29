import { Box, Grid, Typography, useMediaQuery, useTheme } from "@mui/material";
import React from "react";
import { ShowAnswerProps } from "../../../interface/Interface";

const ShowAnswer: React.FC<ShowAnswerProps> = ({
  num,
  totalNum,
  rightAnswer,
  wrongAnswer,
}) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <div>
      <Box style={{ display: "flex" }}>
        <Grid container spacing={10}>
          <Grid item sx={{ display: "flex", alignItems: "center" }}>
            <Typography style={{ color: "#03A63C" }}>{rightAnswer}</Typography>
            <Box
              style={{
                width: "30px",
                height: "8px",
                backgroundColor: "#03A63C",
                marginLeft: "15px",
                borderRadius: "4px",
              }}
            ></Box>
          </Grid>
          <Grid item sx={{ display: "flex", alignItems: "center" }}>
            <Box
              style={{
                width: "30px",
                height: "8px",
                backgroundColor: "#F05656",
                marginRight: "15px",
                borderRadius: "4px",
              }}
            ></Box>
            <Typography style={{ color: "#F05656" }}>{wrongAnswer}</Typography>
          </Grid>
        </Grid>
      </Box>
      <Box
        sx={{
          flexDirection: isSmallScreen ? "column-reverse" : "row",
          display: "flex",
          justifyContent: "space-between",
          marginTop: "2rem",
        }}
      >
        <Typography
          style={{ color: "#5E5F60", fontWeight: "bold", fontSize: "18px" }}
        >
          Choose the correct answer from the option below.
        </Typography>
        <Typography style={{ marginBottom: isSmallScreen ? "1rem" : "" }}>
          {num + 1} of {totalNum} questions
        </Typography>
      </Box>
    </div>
  );
};

export default ShowAnswer;
