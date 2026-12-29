import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { FC } from "react";

const outerTheme = createTheme({
  palette: {
    secondary: {
      main: "#F2B90C",
    },
  },
});

const ProgressNoValue: FC<{ value?: number }> = ({ value }) => {
  return (
    <ThemeProvider theme={outerTheme}>
      <Box sx={{ width: "100%" }}>
        <LinearProgress
          variant="determinate"
          value={value || 0}
          color="secondary"
          sx={{ borderRadius: "0.375rem", height: "0.375rem" }}
        />
      </Box>
    </ThemeProvider>
  );
};

export default ProgressNoValue;
