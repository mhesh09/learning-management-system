import { Box, CircularProgress, Typography } from "@mui/material";
import { ProfileBlockProps } from "../interfaces/dashboard";
import React from "react";

const CircularProgressBlock: React.FC<ProfileBlockProps> = ({
  data,
  color,
  backgroundColor,
  progress,
}) => {
  return (
    <div>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        <Typography
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: "0.7rem",
            color: color,
          }}
        >
          {data}
          <br />
          Pts. {progress}
        </Typography>
        <CircularProgress
          style={{
            position: "relative",
            borderRadius: "50%",
            boxShadow: `inset 0 0 0px 11px ${backgroundColor}`,
            backgroundColor: "transparent",
            color: color,
          }}
          variant={"determinate"}
          size={140}
          thickness={3}
          value={progress}
        />
      </Box>
    </div>
  );
};

export default CircularProgressBlock;
