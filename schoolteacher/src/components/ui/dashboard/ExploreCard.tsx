import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { CardActions, Grid } from "@mui/material";
import { Course } from "../../../pages/dashboard/interfaces/main";
import LinkButton from "../linkbutton";

interface Props {
  data: Course;
}

const ExploreCard: React.FC<Props> = ({ data }) => {
  return (
    <Grid item xs={12} md={3}>
      <Card sx={{ width: "100%" }}>
        <CardMedia
          component="img"
          height="140"
          image={
            data.images && data.images.length > 0 ? data.images[0].image : ""
          }
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {data.name}
          </Typography>
          <Typography noWrap variant="body2" color="text.secondary">
            {data.description}
          </Typography>
        </CardContent>
        <CardActions>
          <LinkButton
            text="Continue"
            to={`/enroll-courses/${data.id}/start/`}
          />
        </CardActions>
      </Card>
    </Grid>
  );
};

export default ExploreCard;
