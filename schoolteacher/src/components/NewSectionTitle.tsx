import { Typography, Divider } from "@mui/material";

const NewSectionTitle = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) => (
  <>
    <Typography
      variant="h5"
      style={{ color: "#005387", fontWeight: "bold", marginTop: "2rem" }}
    >
      {title}
    </Typography>
    {subtitle && <span style={{ color: "#FDB913" }}>{subtitle}</span>}
    <Divider />
  </>
);

export default NewSectionTitle;
