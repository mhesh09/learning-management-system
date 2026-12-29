import { ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

interface Props {
  icon: any;
  text: string;
  pathName: string;
  currentPathName: string;
  close: any;
}

const DrawerItem = ({ icon, text, pathName, currentPathName }: Props) => {
  const isSelected = currentPathName.includes(pathName);
  const styles = {
    bg: isSelected
      ? {
          backgroundColor: "#005387",
          "&:hover": { backgroundColor: "#005387" },
        }
      : undefined,
    fg: { color: isSelected ? "#fff" : "#005387" },
  };
  return (
    <ListItemButton component={Link} sx={styles.bg} to={pathName}>
      <ListItemIcon style={{ minWidth: "40px", ...styles.fg }}>
        {icon}
      </ListItemIcon>
      <ListItemText primary={text} style={styles.fg} />
    </ListItemButton>
  );
};

export default DrawerItem;
