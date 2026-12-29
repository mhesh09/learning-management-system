import { Divider, Typography } from "@mui/material";
import Checkbox from "../../../components/ui/checkbox/Checkbox";

interface Props {
  title: string;
  labels: string[];
}

const FilterSection = ({ title, labels }: Props) => {
  return (
    <>
      <Divider style={{ margin: "20px 0" }} />
      <Typography
        variant="h6"
        gutterBottom
        style={{ fontSize: 18, marginBottom: "15px" }}
      >
        {title}
      </Typography>
      {labels.map((e) => (
        <Checkbox key={e} label={e} />
      ))}
    </>
  );
};

export default FilterSection;
