import { CircularProgress } from "@mui/material";

const AsyncLoader = () => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "85vh",
    }}
  >
    <CircularProgress color="secondary" />
  </div>
);

export default AsyncLoader;
