import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { Box, Grid } from "@mui/material";
import ProgressNoValue from "./ProgressNoValue";
import { FC } from "react";
import { LastActivity } from "../interfaces/main";

interface Props {
  data: LastActivity;
}

const LastActivityCard: FC<Props> = ({ data }) => {
  return (
    <Grid item xs={12} md={3}>
      <Card
        sx={{
          width: "100%",
        }}
      >
        <CardMedia
          component="img"
          height="130"
          image={
            data.course.images && data.course.images.length > 0
              ? data.course.images[0].image
              : ""
          }
          alt="green iguana"
        />
        <CardContent>
          <Typography
            sx={{
              color: "#CF5470",
              fontSize: "1.0625rem",
              fontWeight: "500",
              mb: "0.75rem",
            }}
          >
            {data.course.name}
          </Typography>

          <Box
            sx={{
              backgroundColor: "#EAEDEF",
              maxHeight: "3.5rem",
              padding: "1rem 0.5rem",
              borderRadius: "6px",
            }}
          >
            <ProgressNoValue value={data.course.progress} />
            {/* <Typography
              sx={{
                fontWeight: "500",
                mt: "0.5rem",
                display: "flex",
                justifyContent: "space-between",
              }}
            > */}
            {/* <Typography
              sx={{
                fontSize: "0.9rem",
                color: "#5E5F60",
                mt: "0.5rem",
                fontWeight: "400",
                display: "flex",
                justifyContent: "space-between",
              }}
            > */}
            <div
              style={{
                marginTop: "0.5rem",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              Completed:
              <Typography
                sx={{
                  // fontSize: "0.9rem",
                  // color: "#5E5F60",
                  // fontWeight: "400",
                  fontSize: "0.9rem",
                  color: "#000000",
                  fontWeight: "500",
                  ml: "0.3rem",
                }}
              >
                {data.course.progress}%
              </Typography>
            </div>
            {/* </Typography> */}
            {/* <Typography
                sx={{
                  fontSize: "0.9rem",
                  color: "#5E5F60",
                  fontWeight: "400",
                  display: "flex",
                  marginLeft: ".5rem",
                }}
              >
                Days:
                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    color: "#000000",
                    fontWeight: "500",
                    ml: "0.3rem",
                  }}
                >
                  07
                </Typography>
              </Typography> */}
          </Box>
        </CardContent>
      </Card>
    </Grid>
  );
};

export default LastActivityCard;
