import { Avatar } from "@mui/material";
import { FC } from "react";

function stringToColor(string: string) {
  let hash = 0;
  let i;

  /* eslint-disable no-bitwise */
  for (i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = "#";

  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }
  /* eslint-enable no-bitwise */

  return color;
}

function stringAvatar(name: string) {
  let variable = "UP";
  const names = name.split(" ");
  if (names.length > 2) {
    variable = `${names[0][0]}${names[1][0]}`;
  }
  return {
    sx: {
      bgcolor: stringToColor(name),
    },
    children: variable.toUpperCase(),
  };
}

const AvatarUI: FC<{ fullName?: string }> = ({ fullName }) => {
  return <Avatar {...stringAvatar(fullName || "")} />;
};

export default AvatarUI;
