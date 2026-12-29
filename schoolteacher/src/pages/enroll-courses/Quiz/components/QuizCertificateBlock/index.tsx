import React from "react";
import { QuizCertificateInterface } from "../../interface/Interface";
import { Box, Card, Typography, useMediaQuery, useTheme } from "@mui/material";
import { RootObject } from "../../../../dashboard/interfaces/main";
import useAxios from "../../../../../hooks/useAxios";

const QuizCertificate: React.FC<QuizCertificateInterface> = ({
  setTab,
  handleNavigationButton,
}) => {
  const { loading, data } = useAxios<RootObject>("/lms/dashboard/", "get");
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const today = new Date();
  const getOrdinalIndicator = (day: number) => {
    const suffixes = ["th", "st", "nd", "rd"];
    const relevantDigits = day % 100 > 10 && day % 100 < 20 ? 0 : day % 10;
    const suffix = suffixes[relevantDigits] || suffixes[0];
    return `${day}${suffix}`;
  };
  const options: any = { month: "long", year: "numeric" };
  const day = getOrdinalIndicator(today.getDate());
  const currentDate = `${day} Day of ${today.toLocaleDateString(
    undefined,
    options
  )}`;

  return (
    <div>
      <Card
        sx={{
          padding: isSmallScreen ? "3rem 1rem" : "3rem",
          boxShadow: "0px 0px 14px 1px rgba(0, 0, 0, 0.25)",
          borderRadius: "8px",
        }}
      >
        <Box sx={{ width: isSmallScreen ? "100%" : "80%", margin: "0 auto" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              width: isSmallScreen ? "100%" : "unset",
              margin: isSmallScreen ? "0 auto" : "unset",
            }}
          >
            <img
              src="/lms/assets/certificate.png"
              alt="monkey"
              style={{ width: isSmallScreen ? "100%" : "unset" }}
            ></img>
          </Box>
          <Typography
            style={{
              fontSize: "20px",
              textAlign: "center",
              marginTop: isSmallScreen ? "30px" : "unset",
            }}
          >
            This Certificate is presented to
          </Typography>
          <Typography
            style={{
              fontFamily: "'Parisienne', cursive",
              fontSize: "40px",
              color: "#D40404",
              textDecoration: "underline",
              textDecorationColor: "#5E5F60",
              textAlign: "center",
              marginTop: "30px",
            }}
          >
            {data?.results?.user?.full_name}
          </Typography>
          <Typography
            style={{ fontSize: "20px", textAlign: "center", marginTop: "20px" }}
          >
            For successfully completing the course and quiz of &nbsp;
            {data?.results?.enrolled_courses[0]?.course?.name} as presented by
            the Sajilo Shikshya.
          </Typography>
          <Typography
            style={{ fontSize: "20px", textAlign: "center", marginTop: "30px" }}
          >
            Presented this on {currentDate}
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: isSmallScreen ? "100px" : "60px",
              position: isSmallScreen ? "relative" : "unset",
            }}
          >
            <Box>
              <hr style={{ marginRight: isSmallScreen ? "8px" : "unset" }}></hr>
              <Typography style={{ textAlign: "center", fontWeight: "bold" }}>
                John Smith
              </Typography>
              <Typography style={{ textAlign: "center" }}>
                Chief Executive Officer
              </Typography>
            </Box>
            <Box
              sx={{
                width: "100px",
                position: isSmallScreen ? "absolute" : "unset",
                top: isSmallScreen ? "-90%" : "unset",
                right: isSmallScreen ? "32%" : "unset",
              }}
            >
              <img
                src="/lms/assets/logo.png"
                alt="monkey"
                style={{ width: "100%" }}
              ></img>
            </Box>
            <Box>
              <hr style={{ marginLeft: isSmallScreen ? "8px" : "unset" }}></hr>
              <Typography style={{ textAlign: "center", fontWeight: "bold" }}>
                John Smith
              </Typography>
              <Typography style={{ textAlign: "center" }}>
                Chief Executive Officer
              </Typography>
            </Box>
          </Box>
        </Box>
      </Card>
    </div>
  );
};

export default QuizCertificate;
