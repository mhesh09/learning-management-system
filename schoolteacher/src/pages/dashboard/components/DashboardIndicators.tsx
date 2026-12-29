import { FC } from "react";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Typography,
} from "@mui/material";
import { Stat } from "../interfaces/main";

interface Props {
  metrics: Stat;
}

const DashboardIndicators: FC<Props> = ({ metrics }) => {
  return (
    <Card style={{ width: "100%", margin: "0 auto" }}>
      <CardContent>
        <h1 style={{ color: "#005387" }}>John Kumar Singh</h1>
        <Grid container spacing={2} justifyContent="space-between">
          <Grid item>
            <div style={{ position: "relative" }}>
              <Avatar
                sx={{ width: 120, height: 120 }}
                alt="Remy Sharp"
                src="/lms/assets/aashma.png"
              />
              {/* <img
                src="/lms/assets/cameraicon.svg"
                alt="icon"
                style={{ position: "absolute", right: 0, top: 0 }}
              /> */}
            </div>
          </Grid>
          {/* <Grid item justifyContent="space-between"> */}
          <div>
            <Box
              sx={{
                position: "relative",
                display: "inline-flex",
                marginLeft: "10px",
              }}
            >
              <CircularProgress
                variant="determinate"
                value={Math.floor(
                  (metrics.total_achievements /
                    metrics.total_earnable_achievements) *
                    100
                )}
                size={120}
                color="success"
              />
              <Box
                sx={{
                  top: 0,
                  left: 0,
                  bottom: 0,
                  right: 0,
                  position: "absolute",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography
                  variant="caption"
                  component="div"
                  color="text.secondary"
                  style={{ textAlign: "center" }}
                >
                  <span style={{ fontSize: "9px" }}>
                    Achievements
                    <br />
                    Pts.
                  </span>
                  <span
                    style={{
                      fontWeight: "bold",
                      color: "green",
                      fontSize: "22px",
                    }}
                  >
                    {metrics.total_achievements}
                  </span>
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                position: "relative",
                display: "inline-flex",
                marginLeft: "10px",
              }}
            >
              <CircularProgress
                variant="determinate"
                value={Math.floor(
                  (metrics.total_earned_points /
                    metrics.total_earnable_points) *
                    100
                )}
                size={120}
                color="secondary"
              />
              <Box
                sx={{
                  top: 0,
                  left: 0,
                  bottom: 0,
                  right: 0,
                  position: "absolute",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography
                  variant="caption"
                  component="div"
                  color="text.secondary"
                  style={{ textAlign: "center" }}
                >
                  <span style={{ fontSize: "9px" }}>
                    Total Points
                    <br />
                    Pts.
                  </span>
                  <span
                    style={{
                      fontWeight: "bold",
                      color: "#430582",
                      fontSize: "22px",
                    }}
                  >
                    {metrics.total_earned_points}
                  </span>
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                position: "relative",
                display: "inline-flex",
                marginLeft: "10px",
              }}
            >
              <CircularProgress
                variant="determinate"
                value={Math.floor(
                  (metrics.total_badges / metrics.total_earnable_badges) * 100
                )}
                size={120}
                color="error"
              />
              <Box
                sx={{
                  top: 0,
                  left: 0,
                  bottom: 0,
                  right: 0,
                  position: "absolute",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography
                  variant="caption"
                  component="div"
                  color="#005387"
                  style={{ textAlign: "center" }}
                >
                  <span style={{ fontSize: "9px" }}>
                    Total Badges
                    <br />
                    Bdg.
                  </span>
                  <span
                    style={{
                      fontWeight: "bold",
                      color: "#d32f2f",
                      fontSize: "22px",
                    }}
                  >
                    {Math.floor(metrics.total_badges)}
                  </span>
                </Typography>
              </Box>
            </Box>
          </div>
          {/* </Grid> */}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default DashboardIndicators;
