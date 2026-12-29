import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";
import { LearningStat } from "../interfaces/main";
import { Card, Typography } from "@mui/material";

const LearningStats: React.FC<LearningStat> = ({ month, stats }) => {
  const options: ApexOptions = {
    chart: {
      id: "basic-bar",
      toolbar: {
        show: false,
      },
    },
    title: {
      text: "Learning Statistics",
      align: "left",
      style: { color: "#005387" },
    },
    colors: ["#FDB913"],
    grid: {
      row: {
        colors: ["#f3f3f3", "transparent"],
        opacity: 0.5,
      },
    },
    markers: {
      size: 4,
      colors: ["#fff"],
      strokeColors: ["#FDB913"],
    },
    xaxis: {
      categories: stats?.map((stat) => stat.date),
    },
  };
  const series: any = [
    {
      name: "Points collected",
      data: stats?.map((stat) => stat.points_collected),
    },
  ];
  return (
    <Card
      sx={{
        borderRadius: "6px",
        height: "100%",
        padding: "15px",
      }}
    >
      <div className="mixed-chart">
        <Typography style={{ textAlign: "end" }}>{month}</Typography>
        <Chart options={options} series={series} type="line" />
      </div>
    </Card>
  );
};

export default LearningStats;
