import { Box, Card, CardContent, CardMedia, Typography } from "@mui/material";
import { Teacher } from "../pages/my-classroom/interfaces/my-classroom";
import { FC } from "react";

interface Props {
  teacher: Teacher;
  subtitle: string;
}
const CurriculumHeadsItem: FC<Props> = ({ teacher, subtitle }) => {
  return (
    <Card
      sx={{
        boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.2)",
        borderRadius: "6px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <CardMedia
        component="img"
        sx={{
          maxWidth: "65px",
          height: "65px",
          borderRadius: "50%",
          marginLeft: "10px",
        }}
        image={
          teacher.image || "https://cdn.asparksys.com/medias/1674127800645.png"
        }
      />

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "80%",
          flexWrap: "wrap",
        }}
      >
        <CardContent sx={{ flex: "1 0 auto" }}>
          <Typography
            component="div"
            variant="h5"
            sx={{ fontSize: "16px", fontWeight: "600" }}
          >
            {teacher.full_name}
          </Typography>

          <Typography
            variant="subtitle1"
            color="text.secondary"
            component="div"
            sx={{ fontSize: "14px" }}
          >
            {subtitle}
          </Typography>
        </CardContent>
      </Box>
    </Card>
  );
};
export default CurriculumHeadsItem;
