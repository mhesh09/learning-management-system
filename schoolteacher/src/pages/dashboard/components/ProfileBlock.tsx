import {
  Avatar,
  Box,
  Card,
  Grid,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React from "react";
import { ProfileBlockProps } from "../interfaces/dashboard";
import CircularProgressBlock from "./CircularProgressBlock";
import DashboardCards from "./DashboardCharts";

const ProfileBlock: React.FC<ProfileBlockProps> = ({
  total_achievements,
  total_badges,
  total_earned_points,
  userName,
  imgUrl,
  email,
  phoneno,
  assignclass,
}) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <div>

      <Box component="div" sx={{mt:2}}>
        <DashboardCards/>
      </Box>



      <Card variant="outlined" sx={{ borderRadius: "10px", marginTop: "2rem" }}>
        <Box sx={{ p: 5 }}>
          {/* <Box>
            <Typography
              variant="h5"
              style={{
                color: "#005387",
                fontWeight: "bold",
                marginBottom: "1rem",
                textAlign: isSmallScreen ? "center" : "left",
              }}
            >
              {userName}
            </Typography>
          </Box> */}
          <Box>
            <Grid container spacing={2} style={{ marginTop: "1rem" }}>
            
              <Grid
                item
                xs={24}
                md={6}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  paddingLeft: "1rem",
                }}
              >
                <Box>
                  <Avatar
                    alt={`https://inspireinstitute.inspireief.com${imgUrl}`}
                    src={`https://inspireinstitute.inspireief.com/${imgUrl}`}
                    sx={{
                      width: 150,
                      height: 150,
                    }}
                  ></Avatar>
                </Box>
              </Grid>
            
            
              <Grid
                item
                xs={24}
                md={6}
                style={{
                  display: "flex",
                  marginTop: isSmallScreen ? "1rem" : "",
                }}
              >
                <Box>
                  <Typography
                    variant="h5"
                    style={{
                      color: "#005387",
                      fontWeight: "bold",
                      marginBottom: "1rem",
                      textAlign: isSmallScreen ? "center" : "left",
                    }}
                  >
                    Basic Details
                  </Typography>

                  <p><b>Name:</b> {userName}</p>
                  <p><b>Email:</b> {email}</p>
                  <p><b>Phone No:</b> {phoneno}</p>
                  
                  {assignclass.length === 0 ? (
                    <></>
                  ) : (
                    <>
                    <span><b>Assigned Classrooms: </b></span>
                      <ul>
                      {assignclass.map((room, index) => (
                        <li>{room.name}</li>
                        
                      ))}
                      </ul>
                    </>
                  )}



                </Box> 


                {/* <CircularProgressBlock
                  data={"Achievements"}
                  progress={total_achievements}
                  color={"#F94F72"}
                  backgroundColor={"#fbd6dd"}
                /> */}
              </Grid>



              



              



            </Grid>
          </Box>
        </Box>
      </Card>
    </div>
  );
};

export default ProfileBlock;
