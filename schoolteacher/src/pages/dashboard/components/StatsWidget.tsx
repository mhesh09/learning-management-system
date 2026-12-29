import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

const Stats = ({ src }: { src: string }) => {
  return (
    <Card
      sx={{
        borderRadius: "0.5rem",
        border: "1px solid #C6CACC",
        boxShadow: "0px 4px 32px rgba(0, 93, 154, 0.08)",
        borderLeft: "0.5rem solid #005387",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 1rem",
      }}
    >
      <CardMedia
        component="img"
        sx={{ maxWidth: "60px", maxHeight: "60px" }}
        image={src}
      />

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "80%",
          flexWrap: "wrap",
        }}
      >
        <CardContent
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Typography
            component="div"
            variant="h5"
            sx={{ fontSize: "1.875rem", fontWeight: "600", color: "#005387" }}
          >
            10
          </Typography>

          <Typography
            variant="subtitle1"
            color="text.secondary"
            component="div"
            sx={{ fontSize: "1rem" }}
          >
            Messages
          </Typography>
        </CardContent>
      </Box>
    </Card>
  );
};

export default Stats;
