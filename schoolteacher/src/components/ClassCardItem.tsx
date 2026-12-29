import { FC, useState } from "react";
import moment from "moment";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { Link } from "react-router-dom";
import { Box } from "@mui/system";
import { Result } from "../pages/my-classroom/interfaces/my-classroom";

const ClassCardItem: FC<{ classroom: Result }> = ({ classroom }) => {
  const [expanded, setExpanded] = useState(false);
  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <Link
      to={`/my-classroom/${classroom.id}`}
      style={{ textDecoration: "none", height: "300px" }}
    >
      <Card
        sx={{
          mt: 4,
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)",
          height: "100%",
        }}
      >
        <CardHeader
          sx={{
            borderRadius: "6px",
            backgroundColor: "#005387",
            height: "40%",
            //   backgroundImage: `url("https://mui.com/static/images/cards/contemplative-reptile.jpg")`,
          }}
          avatar={
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                justifyContent: "flex-end",
              }}
            >
              <Typography
                sx={{
                  color: "#FFFFFF",
                  fontSize: "24px",
                  fontWeight: 400,
                  mt: "3%",
                }}
              >
                {classroom.name}
              </Typography>
              <Typography sx={{ color: "#FFFFFF", fontSize: "15px" }}>
                {classroom?.teacher![0]?.full_name}
              </Typography>
              <Box sx={{ flexGrow: 1 }} />
              {/* <CardMedia
                sx={{ position: "relative", left: "15%" }}
                component="img"
                width="30"
                height="100"
                image="/lms/assets/class.png"
              /> */}
            </Box>
          }
          action={
            <IconButton aria-label="settings" sx={{ color: "#FFFFFF" }}>
              <MoreVertIcon />
            </IconButton>
          }
        ></CardHeader>
        <CardContent sx={{ height: "70%" }}>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ fontWeight: "bold", color: "#000000" }}
          >
            Today's Class -
          </Typography>
          {classroom?.schedule?.map((e, idx) => (
            <Typography
              key={idx}
              variant="body2"
              color="text.secondary"
              sx={{ color: "#000000" }}
            >
              {moment(e.start_time, "hh:mm:ss").format("LT")} - Normal Class
            </Typography>
          ))}
        </CardContent>
      </Card>
    </Link>
  );
};

export default ClassCardItem;
