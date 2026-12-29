import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Stepper1 from "./Stepper1";

export default function Accordion2() {
  const [expanded, setExpanded] = React.useState();

  const handleChange = (panel: any) => (event: any, isExpanded: any) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <div>
      <Accordion
        elevation={0}
        expanded={expanded === "panel1"}
        onChange={handleChange("panel1")}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1bh-content"
          id="panel1bh-header"
        >
          <Typography
            sx={{
              mr: "0.75rem",
              display: "flex",
              fontSize: "1.15rem",
              alignItems: "center",
            }}
          >
            <img
              src="/lms/assets/target.svg"
              alt="level"
              width="25px"
              height="25px"
            />
          </Typography>
          <Typography
            sx={{
              mr: "1rem",
              flexShrink: 0,
              fontSize: "1.15rem",
              fontWeight: "500",
            }}
          >
            01
          </Typography>
          <Typography
            sx={{
              mr: "1rem",
              color: "text.secondary",
              fontSize: "1.15rem",
              fontWeight: "400",
            }}
          >
            Alphabets
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Stepper1 />
        </AccordionDetails>
      </Accordion>
      <Accordion
        elevation={0}
        expanded={expanded === "panel2"}
        onChange={handleChange("panel2")}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2bh-content"
          id="panel2bh-header"
        >
          <Typography
            sx={{
              mr: "0.75rem",
              display: "flex",
              fontSize: "1.15rem",
              alignItems: "center",
            }}
          >
            <img
              src="/lms/assets/target.svg"
              alt="level"
              width="25px"
              height="25px"
            />
          </Typography>
          <Typography
            sx={{
              mr: "1rem",
              flexShrink: 0,
              fontSize: "1.15rem",
              fontWeight: "500",
            }}
          >
            02
          </Typography>
          <Typography
            sx={{
              mr: "1rem",
              color: "text.secondary",
              fontSize: "1.15rem",
              fontWeight: "400",
            }}
          >
            Unit 2: Me and My Family
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Stepper1 />
        </AccordionDetails>
      </Accordion>
      <Accordion
        elevation={0}
        expanded={expanded === "panel3"}
        onChange={handleChange("panel3")}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel3bh-content"
          id="panel3bh-header"
        >
          <Typography
            sx={{
              mr: "0.75rem",
              display: "flex",
              fontSize: "1.15rem",
              alignItems: "center",
            }}
          >
            <img
              src="/lms/assets/target.svg"
              alt="level"
              width="25px"
              height="25px"
            />
          </Typography>
          <Typography
            sx={{
              mr: "1rem",
              flexShrink: 0,
              fontSize: "1.15rem",
              fontWeight: "500",
            }}
          >
            03
          </Typography>
          <Typography
            sx={{
              mr: "0.75rem",
              color: "text.secondary",
              fontSize: "1.15rem",
              fontWeight: "400",
            }}
          >
            Unit 3: My Daily Life
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Stepper1 />
        </AccordionDetails>
      </Accordion>
      <Accordion
        elevation={0}
        expanded={expanded === "panel4"}
        onChange={handleChange("panel4")}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel4bh-content"
          id="panel4bh-header"
        >
          <Typography
            sx={{
              mr: "0.75rem",
              display: "flex",
              fontSize: "1.15rem",
              alignItems: "center",
            }}
          >
            <img
              src="/lms/assets/target.svg"
              alt="level"
              width="25px"
              height="25px"
            />
          </Typography>
          <Typography
            sx={{
              mr: "1rem",
              flexShrink: 0,
              fontSize: "1.15rem",
              fontWeight: "500",
            }}
          >
            04
          </Typography>
          <Typography
            sx={{
              color: "text.secondary",
              fontSize: "1.15rem",
              fontWeight: "400",
            }}
          >
            Unit 4: Our School
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Stepper1 />
        </AccordionDetails>
      </Accordion>
    </div>
  );
}
