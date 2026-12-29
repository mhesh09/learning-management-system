import React from "react";
import {
  Box,
  Container,
  Card,
  Typography,
  Chip,
  Button,
  Stack,
  Divider,
  Avatar,
  List,
  ListItemButton,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";

import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CalculateOutlinedIcon from "@mui/icons-material/CalculateOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useNavigate, useParams } from "react-router-dom";
import useAxios from "../../hooks/useAxios";
import { Root } from "./interfaces/courseStart";
import AsyncLoader from "../../components/AsyncLoading";
import { frontendStripHtmlTags } from "../../utils/helper";

export default function CourseDetailsPage() {
  const sessions = [
    { title: "Session 1", subtitle: "Introduction & Basics" },
    { title: "Session 2", subtitle: "Numbers and Counting" },
    { title: "Session 3", subtitle: "Shapes and Sizes" },
    { title: "Session 4", subtitle: "Simple Addition" },
  ]; 
  const { id } = useParams();
  const { loading, data } = useAxios<Root>(`/subjects/${id}/`, "get");
  const navigate = useNavigate()

  const handleTopicClick = (item:any,chapter:any,topic:any)=>{
    navigate(`/enroll-courses/player/${data?.id}/start/`,{
      state:{
        unit:item,
        chapter,
        topic
      }
    })
  }

  if (loading) return <AsyncLoader />;


  return (
    <Box sx={{  minHeight: "100vh", py: { xs: 4, md: 8 } }}>
      <Container maxWidth="lg">
        {/* Hero Card */}
        <Card
          elevation={0}
          sx={{
            borderRadius: 4,
            border: "1px solid",
            borderColor: "grey.200",
            overflow: "hidden",
            mb: 4,
          }}
        >
          <Box
            sx={{
              p: { xs: 3, md: 5 },
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 4,
              alignItems: { xs: "flex-start", md: "center" },
            }}
          >
            {/* Icon */}
            <Box
              sx={{
                width: { xs: 96, md: 128 },
                height: { xs: 96, md: 128 },
                borderRadius: 4,
                bgcolor: "primary.50",
                border: "1px solid",
                borderColor: "primary.100",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
             <Box component="img" src={data?.subject_image} sx={{width:"inherit",height:"inherit"}}/>
            </Box>

            {/* Content */}
            <Box sx={{ flex: 1 }}>
              <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
                <Chip label={`Class: ${data?.classroom}`} color="success" size="small" />
                { data?.year ? (<Chip label={data?.year} variant="outlined" size="small" />) : ('') }
                
              </Stack>

              <Typography
                variant="h4"
                fontWeight={800}
                sx={{ mb: 1, fontSize: { xs: "1.6rem", md: "2.1rem" } }}
              >
                {data?.name}
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ maxWidth: 700, mb: 3, lineHeight: 1.8 }}
              >
                {frontendStripHtmlTags(data?.description)}
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={3}
                useFlexGap
              >
                {data?.duration?<>
                <Stack direction="row" spacing={1} alignItems="center">
                  <AccessTimeIcon fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    {data?.duration} hrs duration
                  </Typography>
                </Stack>
                </>:<></>}
                <Stack direction="row" spacing={1} alignItems="center">
                  <Inventory2OutlinedIcon
                    fontSize="small"
                    color="action"
                  />
                  <Typography variant="body2" color="text.secondary">
                    {data?.lessons} Sessions
                  </Typography>
                </Stack>
              </Stack>
            </Box>

            {/* CTA */}
            <Box sx={{ width: { xs: "100%", md: "auto" } }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<PlayArrowIcon />}
                fullWidth
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 3,
                  fontWeight: 700,
                  textTransform: "none",
                }}
                // href={`/enroll-courses/player/${data?.id}/start/`}
                onClick={()=>
                    handleTopicClick(data?.subject_unit?.[0],data?.subject_unit?.[0]?.subject_chapter?.[0],data?.subject_unit?.[0]?.subject_chapter?.[0]?.subject_topic?.[0])
                  }
              >
                Start Learning
              </Button>
            </Box>
          </Box>
        </Card>

        {/* Course Content */}
        <Typography variant="h6" fontWeight={800} sx={{ mb: 2, px: 1 }}>
          Course Content
        </Typography>

        {data?.subject_unit?.map((item,index)=>(
            <Card
          elevation={0}
          sx={{
            borderRadius: 4,
            border: "1px solid",
            borderColor: "grey.200",
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              px: 3,
              py: 2,
              bgcolor: "grey.50",
              borderBottom: "1px solid",
              borderColor: "grey.200",
            }}
          >
            <Typography fontWeight={700} color="text.secondary">
              {item?.title} (Subject's Unit List)
            </Typography>
          </Box>

          {/* Sessions */}
          <List disablePadding>
            {item?.subject_chapter?.map((chapter, index) => (
              <React.Fragment key={index}>
                <ListItemButton
                  sx={{
                    px: 3,
                    py: 1.5,
                    "&:hover": {
                      bgcolor: "rgba(0,150,136,0.04)",
                    },
                  }}
                  onClick={()=>
                    handleTopicClick(item,chapter,chapter?.subject_topic?.[0])
                  }
                >
                  <ListItemAvatar>
                    <Avatar
                      sx={{
                        bgcolor: "grey.100",
                        color: "text.secondary",
                        width: 42,
                        height: 42,
                      }}
                    >
                      <PlayArrowIcon fontSize="small" />
                    </Avatar>
                  </ListItemAvatar>

                  <ListItemText
                    primary={
                      <Typography fontWeight={700}>
                        {chapter.title}
                      </Typography>
                    }
                    secondary={frontendStripHtmlTags(chapter.chapter_description)}
                  />
                   <Typography
                      variant="body2"
                      fontWeight={600}
                    >
                      Start
                    </Typography>
                  <ChevronRightIcon fontSize="small" />
                </ListItemButton>

                {index !== sessions.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </Card>
        ))}
        
      </Container>
    </Box>
  );
}