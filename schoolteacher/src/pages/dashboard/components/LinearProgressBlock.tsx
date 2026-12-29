import React from "react";
import { ProgressBlockProps } from "../interfaces/dashboard";
import {
  Box,
  Grid,
  LinearProgress,
  Typography,
  linearProgressClasses,
  styled,
} from "@mui/material";

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor:
      theme.palette.grey[theme.palette.mode === "light" ? 200 : 800],
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: theme.palette.mode === "light" ? "#ffa000" : "#308fe8",
  },
}));

const LinearProgressBlock: React.FC<ProgressBlockProps> = ({ data, value }) => {
  return (
    <div>
      <Box>
        <Typography style={{ marginBottom: "0.5rem" }}>{data}</Typography>
        <Grid container spacing={2} style={{ alignItems: "center" }}>
          <Grid item xs={10}>
            <BorderLinearProgress variant="determinate" value={value} />
          </Grid>
          <Grid item xs={2}>
            <Typography>{value}</Typography>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
};

export default LinearProgressBlock;
