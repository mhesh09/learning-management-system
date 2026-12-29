import { Box } from "@mui/material";
import React from "react";

const MonkeyRope = () => {
  return (
    <div>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          marginTop: "2rem",
          position: "relative",
        }}
      >
        <Box sx={{ position: "absolute", top: "-65px", right: "-70px" }}>
          <img src="/lms/assets/rope.png" alt="rope"></img>
        </Box>
        <Box sx={{ position: "absolute", top: "-30px", right: "-10px" }}>
          <img src="/lms/assets/monkey.png" alt="monkey"></img>
        </Box>
      </Box>
    </div>
  );
};

export default MonkeyRope;
