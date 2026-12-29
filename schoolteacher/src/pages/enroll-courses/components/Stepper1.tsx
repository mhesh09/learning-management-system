import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import StepContent from "@mui/material/StepContent";
import Typography from "@mui/material/Typography";

const steps = [
  {
    label: "1 Function",
    description: `1 Article, 1 Video, 17 Quiz, 2 Game`,
  },
  {
    label: "2 Limit and Continuity",
    description: "1 Article, 1 Video, 17 Quiz, 2 Game",
  },
  {
    label: "3 Mixed GRE Problems",
    description: `1 Article, 1 Video, 17 Quiz, 2 Game`,
  },
  {
    label: "4 Probability",
    description: `1 Article, 1 Video, 17 Quiz, 2 Game`,
  },
];

export default function Stepper1() {
  return (
    <Box sx={{}}>
      <Stepper orientation="vertical" sx={{ marginLeft: "2rem" }}>
        {steps.map((step, index) => (
          <Step key={step.label} sx={{ color: "#5E5F60", fontWeight: "500" }}>
            <StepLabel
              icon={
                <img src="/lms/assets/step.svg" width="22px" height="22px" />
              }
            >
              <Typography
                sx={{
                  fontSize: "1.125rem",
                  fontWeight: "500",
                  color: "#000000",
                }}
              >
                {step.label}{" "}
              </Typography>
            </StepLabel>
            <StepContent sx={{ display: "flex" }}>
              <Typography
                sx={{ fontSize: "0.9rem", fontWeight: "500", color: "#5E5F60" }}
              >
                {step.description}{" "}
              </Typography>
              <hr
                style={{
                  width: "100%",
                  marginTop: "1rem",
                  backgroundColor: "#D4D4D4",
                  border: "1px solid #D4D4D4",
                }}
              />
            </StepContent>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}
