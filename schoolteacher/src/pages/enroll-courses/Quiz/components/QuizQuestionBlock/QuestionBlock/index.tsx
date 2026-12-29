import React from "react";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import { Props } from "../../../interface/Interface";

const QuestionBlock: React.FC<Props> = ({
  question,
  choices,
  checking,
  onAnswer,
  onCheck,
  onNext,
  checkHide,
  setCheckHide,
  selectedValue,
  setSelectedValue,
}) => {
  // const [selectedValue, setSelectedValue] = useState("");
  const handleRadioButton = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
    setCheckHide(false);
  };

  const isSubmitDisabled = !selectedValue || selectedValue === "" || checkHide;

  return (
    <div>
      <Box></Box>
      <Box sx={{ display: "flex", justifyContent: "start", marginTop: "2rem" }}>
        <Typography style={{ fontSize: "24px", fontWeight: "bold", color: "" }}>
          <div dangerouslySetInnerHTML={{ __html: question }} />
        </Typography>
      </Box>
      <Box sx={{ marginTop: "2rem" }}>
        <FormControl
          component="fieldset"
          size="small"
          style={{ width: "100%" }}
        >
          <RadioGroup
            aria-label="options"
            name="options"
            value={selectedValue}
            onChange={handleRadioButton}
            aria-required
          >
            <Grid container spacing={5}>
              {choices.map((choice, index) => (
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    key={index}
                    value={choice.text}
                    control={
                      <Radio
                        color="success"
                        style={{
                          color: checking
                            ? choice.is_correct
                              ? "#fff"
                              : selectedValue === choice.text
                              ? "#fff"
                              : ""
                            : "",
                        }}
                      />
                    }
                    label={
                      <div dangerouslySetInnerHTML={{ __html: choice.text }} />
                    }
                    style={{
                      pointerEvents: checking ? "none" : "auto",
                      width: "100%",
                      border: "1px solid #5E5F60",
                      padding: "0.5rem",
                      borderRadius: "5px",
                      color: checking
                        ? choice.is_correct
                          ? "#fff"
                          : selectedValue === choice.text
                          ? "#fff"
                          : ""
                        : "",
                      backgroundColor: checking
                        ? choice.is_correct
                          ? "#078C41"
                          : selectedValue === choice.text
                          ? "#FE4141"
                          : ""
                        : "",
                    }}
                    onClick={() => {
                      if (!checking) {
                        onAnswer(choice);
                      }
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </RadioGroup>
        </FormControl>
        <Box
          sx={{
            display: "flex",
            justifyContent: "end",
            marginTop: "2rem",
          }}
        >
          {checking ? (
            <Button
              style={{ background: "#005387", padding: "1rem 2rem" }}
              onClick={onNext}
            >
              Next
            </Button>
          ) : (
            <Button
              // disabled={isSubmitDisabled}
              style={{
                background: selectedValue === "" ? "grey" : "#005387",
                padding: "1rem 2rem",
                display: isSubmitDisabled ? "none" : "",
              }}
              onClick={onCheck}
            >
              Check
            </Button>
          )}
        </Box>
      </Box>
    </div>
  );
};

export default QuestionBlock;
