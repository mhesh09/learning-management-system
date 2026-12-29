import React from "react";

interface Props {
  icon: JSX.Element;
  title: string;
  subtitle: string;
}

const CourseInfoBadge = ({ icon, title, subtitle }: Props) => {
  return (
    <div style={{ display: "flex" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            borderRadius: 20,
            height: 40,
            width: 40,
            backgroundColor: "#005387",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: ".5rem",
          }}
        >
          {React.cloneElement(icon, { style: { color: "#fff" } })}
        </div>
        <span style={{ color: "grey" }}>{title}</span>
        <span style={{ color: "#005387" }}>{subtitle}</span>
      </div>
    </div>
  );
};

export default CourseInfoBadge;
