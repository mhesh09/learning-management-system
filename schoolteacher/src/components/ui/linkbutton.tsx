import { Link } from "react-router-dom";
import { FC } from "react";

interface Props {
  text: string;
  to: string;
}
const LinkButton: FC<Props> = ({ text, to }) => {
  return (
    <Link
      to={to}
      style={{
        width: "100%",
        maxHeight: "3.375rem",
        backgroundColor: "#005387",
        color: "#fff",
        padding: ".3rem",
        textDecoration: "none",
        textAlign: "center",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      {text}
    </Link>
  );
};

export default LinkButton;
