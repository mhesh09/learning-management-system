import * as React from "react";
import PropTypes from "prop-types";
import LinearProgress from "@mui/material/LinearProgress";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const outerTheme = createTheme({
  palette: {
    secondary: {
      main: "#F2B90C",
    },
  },
});

function LinearProgressWithLabel(props: any) {
  return (
    <ThemeProvider theme={outerTheme}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Box sx={{ width: "12rem", mr: 2 }}>
          <LinearProgress
            color="secondary"
            variant="determinate"
            sx={{ borderRadius: "4px", height: "10px" }}
            {...props}
          />
        </Box>
        <Box sx={{ minWidth: 35 }}>
          <Typography
            color="#16348C"
            sx={{ fontSize: "1rem", fontWeight: "500" }}
          >{`${Math.round(props.value)}%`}</Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

LinearProgressWithLabel.propTypes = {
  /**
   * The value of the progress indicator for the determinate and buffer variants.
   * Value between 0 and 100.
   */
  value: PropTypes.number.isRequired,
};

const ProgressBar: React.FC<{ progress?: number }> = ({ progress }) => {
  return (
    <Box sx={{ width: "100%" }}>
      <LinearProgressWithLabel value={progress || 0} />
    </Box>
  );
};

export default ProgressBar;
