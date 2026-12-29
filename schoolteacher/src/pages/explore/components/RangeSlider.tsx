import { useState } from "react";
import Slider from "@mui/material/Slider";

const marks = [
  {
    value: 2000,
    label: "Rs. 2000",
  },
  {
    value: 10000,
    label: "Rs. 10000",
  },
];

export default function RangeSlider() {
  const [value, setValue] = useState<number[]>([2000, 8000]);

  const handleChange = (event: Event, newValue: number | number[]) => {
    setValue(newValue as number[]);
  };

  return (
    <Slider
      value={value}
      color="secondary"
      onChange={handleChange}
      valueLabelDisplay="auto"
      marks={marks}
      min={1000}
      max={15000}
      valueLabelFormat={(x) => "Rs. " + x}
      step={1000}
    />
  );
}
