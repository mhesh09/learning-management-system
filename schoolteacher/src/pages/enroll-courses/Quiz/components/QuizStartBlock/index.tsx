import {
  Box,
  Button,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React from "react";
import { QuizStartInterface } from "../../interface/Interface";
import CustomCard from "../CustomCard/CustomCard";

const QuizStart: React.FC<QuizStartInterface> = ({
  setTab,
  handleNavigationButton,
  quizTitle,
  quizId,
}) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <div>
      <CustomCard title="Learn with fun">
        <Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              marginTop: "1.5rem",
            }}
          >
            <Typography
              style={{ color: "#5E5F60", fontSize: "1.5rem" }}
              key={quizId}
            >
              {quizTitle}
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              marginTop: "2rem",
            }}
          >
            <img src="/lms/assets/prize.png" alt="prize"></img>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              marginTop: "1.8rem",
            }}
          ></Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              marginTop: "2rem",
            }}
          >
            <Typography
              style={{
                textAlign: isSmallScreen ? "center" : "start",
                color: "#5E5F60",
                fontWeight: "bold",
              }}
            >
              Choose the correct answer from the option below.
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              marginTop: "2rem",
            }}
          >
            <Button
              style={{ background: "#005387", padding: "1rem 2rem" }}
              onClick={handleNavigationButton}
            >
              Start
            </Button>
          </Box>
        </Box>
      </CustomCard>
    </div>
  );
};

export default QuizStart;
