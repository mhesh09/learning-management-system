import React from "react";
import { makeStyles } from "@mui/styles";
import { Card, CardContent, Typography } from "@mui/material";
import { COLORS } from "../../utils/constants";

interface Props {
  count: number;
  subtitle: string;
}

const useStyles = makeStyles({
  root: {
    minWidth: 200,
  },
  count: {
    fontSize: 36,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: 14,
    color: "gray",
  },
});

const StatisticsCountCard: React.FC<Props> = ({ count, subtitle }) => {
  const classes = useStyles();

  return (
    <Card className={classes.root}>
      <CardContent>
        <Typography className={classes.count} variant="h5" component="h2">
          {count}
        </Typography>
        <Typography className={classes.subtitle} variant="body2" component="p">
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default StatisticsCountCard;
