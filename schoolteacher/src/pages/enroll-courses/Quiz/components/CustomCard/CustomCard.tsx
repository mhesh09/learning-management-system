import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import MonkeyRope from "../MonkeyRopeBlock/MonkeyRope";
import { CardProps } from "../../interface/Interface";

const CustomCard: React.FC<CardProps> = ({ title, children }) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <div>
      <Box display={isSmallScreen ? "none" : "block"}>
        <MonkeyRope></MonkeyRope>
      </Box>
      <Card
        sx={{
          padding: isSmallScreen ? "3rem 1rem" : "3rem",
          boxShadow: "0px 0px 14px 1px rgba(0, 0, 0, 0.25)",
          borderRadius: "8px",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Typography style={{ fontSize: "29px", fontWeight: "bold" }}>
            {title}
          </Typography>
        </Box>
        <CardContent>{children}</CardContent>
      </Card>
    </div>
  );
};

export default CustomCard;
