import React from "react";
import { QuizResutInterface } from "../../interface/Interface";
import { Avatar, Box, Button, Grid, Typography } from "@mui/material";
import CustomCard from "../CustomCard/CustomCard";

const QuizResult: React.FC<QuizResutInterface> = ({
  setTab,
  handleNavigationButton,
  points_earned,
  total_correct,
  total_incorrect,
  total_questions,
  handlePlayAgainButton,
}) => {
  return (
    <div>
      <CustomCard>
        <Box sx={{ borderBottom: 1, borderColor: "#5E5F60", padding: "3rem" }}>
          <Grid container spacing={5}>
            <Grid item xs={12} sm={12} md={6}>
              <Typography>Play with SajiloSikshya</Typography>
              <Typography
                style={{
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#005387",
                  marginTop: "0.5rem",
                }}
              >
                Quiz for Grade 1
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={6}>
              <Grid container>
                <Grid item sx={{ marginRight: "1rem" }}>
                  <Box sx={{ position: "relative", width: "fit-content" }}>
                    <Avatar
                      alt={""}
                      src={""}
                      sx={{
                        width: 50,
                        height: 50,
                      }}
                    ></Avatar>
                  </Box>
                </Grid>
                <Grid item>
                  <Typography>Ramisha Pageri</Typography>
                  <Typography>Class 1</Typography>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
        <Box sx={{ padding: "3rem" }}>
          <Box>
            <Typography style={{ fontSize: "29px", fontWeight: "bold" }}>
              Quiz Results
            </Typography>
            <Typography
              style={{
                fontSize: "24px",
                fontWeight: "bold",
                color: "#005387",
                marginTop: "0.5rem",
              }}
            >
              Good job! Keep it up!
            </Typography>
          </Box>
          <Grid container sx={{ marginTop: "2rem" }}>
            <Grid item xs={12} md={5}>
              <Grid container>
                <Grid item xs={12} sm={12} md={5}>
                  <Box>
                    <img
                      src="/lms/assets/prize.png"
                      alt="prize"
                      style={{ width: "100px", height: "100px" }}
                    ></img>
                  </Box>
                </Grid>
                <Grid
                  item
                  xs={12}
                  sm={12}
                  md={7}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "start",
                  }}
                >
                  <Typography
                    style={{
                      color: "#005387",
                    }}
                  >
                    Your Score
                  </Typography>
                  <Typography
                    style={{
                      color: "#005387",
                    }}
                  >
                    {`${points_earned} points`}
                  </Typography>
                </Grid>
                {/* <Grid item xs={12} sm={12} md={12} sx={{ marginTop: "1.5rem" }}>
                  <Typography style={{ color: "#5E5F60" }}>
                    Pay more attention to make it better
                  </Typography>
                </Grid> */}
              </Grid>
            </Grid>
            <Grid item xs={12} md={7}>
              <Grid container>
                <Grid item xs={12} md={6} sx={{ marginTop: "0.5rem" }}>
                  <Grid container>
                    <Grid
                      item
                      sx={{
                        bgcolor: "#005387",
                        width: 15,
                        height: 15,
                        borderRadius: "50px",
                      }}
                    ></Grid>
                    <Grid item xs={3} md={3} sx={{ marginLeft: "1.5rem" }}>
                      100% <br />
                      Completion
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xs={12} md={6} sx={{ marginTop: "0.5rem" }}>
                  <Grid container>
                    <Grid
                      item
                      sx={{
                        bgcolor: "#005387",
                        width: 15,
                        height: 15,
                        borderRadius: "50px",
                      }}
                    ></Grid>
                    <Grid item xs={10} md={10} sx={{ marginLeft: "1.5rem" }}>
                      {total_questions} <br />
                      Total Question
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xs={12} md={6} sx={{ marginTop: "0.5rem" }}>
                  <Grid container>
                    <Grid
                      item
                      sx={{
                        bgcolor: "#078C41",
                        width: 15,
                        height: 15,
                        borderRadius: "50px",
                      }}
                    ></Grid>
                    <Grid item xs={10} md={10} sx={{ marginLeft: "1.5rem" }}>
                      {total_correct} <br />
                      Correct
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xs={12} md={6} sx={{ marginTop: "0.5rem" }}>
                  <Grid container>
                    <Grid
                      item
                      sx={{
                        bgcolor: "#F05656",
                        width: 15,
                        height: 15,
                        borderRadius: "50px",
                      }}
                    ></Grid>
                    <Grid item xs={10} md={10} sx={{ marginLeft: "1.5rem" }}>
                      {total_incorrect} <br />
                      InCorrect
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          <Box
            sx={{ display: "flex", justifyContent: "end", marginTop: "2rem" }}
          >
            <Button
              style={{
                color: "#005387",
                padding: "1rem 2rem",
                background: "#fff",
                border: "1px solid #005387",
                marginRight: "10px",
              }}
              onClick={handlePlayAgainButton}
            >
              Play Again
            </Button>
            <Button
              style={{ background: "#005387", padding: "1rem 2rem" }}
              onClick={handleNavigationButton}
            >
              Next
            </Button>
          </Box>
        </Box>
      </CustomCard>
    </div>
  );
};

export default QuizResult;
