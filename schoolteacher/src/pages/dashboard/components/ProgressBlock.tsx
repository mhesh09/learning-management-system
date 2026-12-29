import { Box, Card } from "@mui/material";
import React from "react";
import { ProgressBlockProps } from "../interfaces/dashboard";
import LinearProgressBlock from "./LinearProgressBlock";

const ProgressBlock: React.FC<ProgressBlockProps> = ({
  ongoing_course,
  quiz_completed,
  course_completed,
}) => {
  return (
    <div style={{ marginTop: "2rem" }}>
      <Box style={{ marginTop: "1rem" }}>
        <Card sx={{ p: 5, borderRadius: "10px" }}>
          <LinearProgressBlock
            data={"My Ongoing Courses"}
            value={ongoing_course}
          />
          <LinearProgressBlock data={"Quiz Completed"} value={quiz_completed} />
          <LinearProgressBlock
            data={"Course Completed"}
            value={course_completed}
          />
        </Card>
      </Box>
    </div>
  );
};

export default ProgressBlock;
