import React, { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  IconButton,
  LinearProgress,
  Stack,
  TextField,
  Typography,
  Divider,
} from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import LinkIcon from "@mui/icons-material/Link";
import LanguageIcon from "@mui/icons-material/Language";
import CodeIcon from "@mui/icons-material/Code";
import ShareIcon from "@mui/icons-material/Share";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import { getQuickStatInfo, getUsersInfo } from "../../utils/queries";
import { getInitialsNameForAvatar } from "../../utils/helper";
import useAxios from "../../hooks/useAxios";
import { RootObject } from "../dashboard/interfaces/main";


const btnStyle = {
  justifyContent: "flex-start",
  textTransform: "none",
  bgcolor: "#e9edf5",
  color: "#1e293b",
  borderRadius: 2,
  px: 2,
  py: 1.2,
  "&:hover": {
    bgcolor: "#dde3ee",
  },
};

type Course = {
  title: string;
  subtitle: string;
  image: string;
};

const courses: Course[] = [
  {
    title: "Advanced UI Systems",
    subtitle: "Module 4 of 12 • 65% done",
    image: "https://via.placeholder.com/60x60?text=UI",
  },
  {
    title: "Data Driven Decisions",
    subtitle: "Module 2 of 8 • 15% done",
    image: "https://via.placeholder.com/60x60?text=Data",
  },
];

const UserProfile: React.FC = () => {
  const [user, setUser] = useState<UserInfo|null>(null);
  const [quickStat,setQuickStat] = useState<QuickStat|null>(null);
  const { loading, data } = useAxios<RootObject>("/lms/dashboard/", "get"); 


  useEffect(() => {
    const fetchData = async () => {
      const data = await getUsersInfo();
      const quickstatdata = await getQuickStatInfo();
      setUser(data);
      setQuickStat(quickstatdata);
    };

    fetchData();
  }, []);


  return (
    <Box sx={{ minHeight: "100vh" }}>
      
      {/* Redacted */}
      
    </Box>
  );
};

export default UserProfile;