import { styled, Tab, Tabs } from "@mui/material";

interface StyledTabProps {
  label: string;
}

const CustomTabs = styled(Tabs)({
  borderBottom: "1px solid #e8e8e8",
  "& .MuiTabs-indicator": {
    backgroundColor: "#005387",
  },
});

const CustomTab = styled((props: StyledTabProps) => (
  <Tab disableRipple {...props} />
))(({ theme }) => ({
  textTransform: "none",
  minWidth: 0,
  [theme.breakpoints.up("sm")]: {
    minWidth: 0,
  },
  fontWeight: theme.typography.fontWeightRegular,
  marginRight: theme.spacing(1),
  color: "rgba(0, 0, 0, 0.85)",
  "&:hover": {
    color: "#000",
    opacity: 1,
  },
  "&.Mui-selected": {
    color: "#005387",
    fontWeight: theme.typography.fontWeightMedium,
  },
  "&.Mui-focusVisible": {
    backgroundColor: "#d1eaff",
  },
}));

interface Props {
  value: number;
  setValue: any;
}

const CoursesTabs = ({ value, setValue }: Props) => {
  return (
    <>
      <CustomTabs
        value={value}
        textColor="inherit"
        indicatorColor="secondary"
        onChange={(e, val) => setValue(val)}
      >
        <CustomTab label="All Courses" />
        <CustomTab label="Ongoing" />
        <CustomTab label="Completed" />
      </CustomTabs>
    </>
  );
};

export default CoursesTabs;
