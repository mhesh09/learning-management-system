import Card from "@mui/material/Card";
import { Box, Button, CardContent, Modal, Typography } from "@mui/material";
import NoticeboardPartial from "./NoticeboardPartial";
import { Notices } from "../interfaces/main";
import React from "react";

const NoticeBoard: React.FC<Notices> = ({ title, created_at }) => {
  return (
    <Card
      sx={{
        borderRadius: "6px",
        display: "flex",
        flexDirection: "column",
        flexWrap: "wrap",
        height: "100%",
      }}
    >
      <CardContent>
        <Typography
          sx={{
            fontWeight: "700",
            color: "#005387",
            mb: "0.8rem",
          }}
        >
          Noticeboard
        </Typography>
        <NoticeboardPartial title={title} created_at={created_at} />
      </CardContent>
    </Card>
  );
};

export default NoticeBoard;
