import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { Button, CardActions } from "@mui/material";
import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";

export default function ExploreCard() {
  const [value, setValue] = React.useState<number | null>(2);

  return (
    <div style={{ margin: "10px" }}>
      <Card
        sx={{
          maxHeight: "21.5rem",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)",
          borderRadius: "0.75rem",
          width: "100%",
        }}
      >
        <CardMedia
          sx={{ borderRadius: "0.75rem" }}
          component="img"
          height="140"
          image="/lms/assets/explore.png"
          alt="green iguana"
        />
        <CardContent>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            {/* <Typography
              sx={{ fontSize: "1rem", fontWeight: "600", color: "#919597" }}
            >
              Level 1
            </Typography> */}

            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Typography
                sx={{
                  fontSize: "0.875rem",
                  fontWeight: "500",
                  color: "#AFAFAF",
                  textDecoration: "line-through",
                }}
              >
                Rs 750
              </Typography>

              <Typography
                sx={{
                  fontSize: "1.125rem",
                  fontWeight: "500",
                  color: "#FDB913",
                  marginLeft: "0.35rem",
                }}
              >
                Rs 500
              </Typography>
            </Box>
          </Box>

          <Typography
            sx={{ color: "#005387", fontSize: "1.25rem", fontWeight: "600" }}
            gutterBottom
            variant="h5"
            component="div"
          >
            Mathematics Table
          </Typography>

          <Typography
            sx={{ color: "#919597", fontSize: "0.875rem", fontWeight: "400" }}
            variant="body2"
            color="text.secondary"
          >
            32 Articles, 5 Quizes, 7 Tests
          </Typography>

          <Box
            sx={{
              color: "#919597",
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <Rating
              sx={{ color: "#FDB913" }}
              name="simple-controlled"
              color="secondary"
              value={value}
              onChange={(event, newValue) => {
                setValue(newValue);
              }}
            />
            <Typography component="legend" style={{ fontSize: ".75rem" }}>
              (1.2k Reviews)
            </Typography>
          </Box>
        </CardContent>

        <CardActions
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Button
            sx={{
              width: "100%",
              maxHeight: "3.375rem",
              backgroundColor: "#005387",
            }}
            variant="contained"
          >
            Enroll Now
          </Button>
        </CardActions>
      </Card>
    </div>
  );
}
