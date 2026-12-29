import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  IconButton,
  Drawer,
  LinearProgress,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Card,
  CardContent,
  Grid,
  Chip,
  Avatar,
  Stack,
  Divider,
  Collapse,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CheckIcon from "@mui/icons-material/Check";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import SettingsIcon from "@mui/icons-material/Settings";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import { useLocation, useParams } from "react-router-dom";
import useAxios from "../hooks/useAxios";
import { CourseTopic, Root } from "../pages/enroll-courses/interfaces/courseStart";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import HLSPlayer from "../pages/enroll-courses/hls";
import { frontendStripHtmlTags, getInitialsNameForAvatar } from "../utils/helper";
import axios from "axios";
import { axiosConfig } from "../utils/constants";
import { toast } from "react-toastify";
import FeedbackWidget from "../components/FeedBackForm";
import MenuIcon from "@mui/icons-material/Menu";


type CoursePlayerState = {
  unit: any;
  chapter: any;
  topic: any;
};

export default function CoursePlayer() {
  const apiUrl = import.meta.env.VITE_API_URL;
  const location = useLocation();
  const { unit, chapter, topic } =
  (location.state as CoursePlayerState) || {};
  
  const [activeSession, setActiveSession] = useState<any>(null);
  const { id,courseid } = useParams();
  const { loading, data } = useAxios<Root>(`/subjects/${id}/`, "get");
  const [open, setOpen] = useState(true);
  // const [subjectOpen,setSubjectOpen] = useState<any>({});
  const [subjectOpen, setSubjectOpen] = useState<Record<string, boolean>>({});
  const [activeTopic, setActiveTopic] = useState<any>(null);
  const [activeUnit,setActiveUnit] = useState<any>(null);
  const [started, setStarted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  

  const handleSubjectToggle = (chapterId:any) => {
    setSubjectOpen((prev)=> ({
      ...prev,
      [chapterId]:!prev[chapterId],
    }))
  }

  const bookmarkThisCourse = async (course_topic_id?: number) => {
      if (course_topic_id) {
        await axios.post(
          "/lms/bookmarks/",
          {
            course_topic_id,
          },
          axiosConfig
        );
      }
    };

  useEffect(() => {
  if (unit && chapter && topic) {
    setActiveTopic(topic);
    setActiveSession(chapter);
    setActiveUnit(unit);
    // open unit collapse
    // setOpenUnit(unit.id);

    // open chapter collapse
    setSubjectOpen((prev) => ({
      ...prev,
      [chapter.id]: true,
    }));
  }
  }, [unit, chapter, topic]);


  const renderSidebarContent = (isMobile: boolean) => (
  <>
    <Box sx={{ p: 3, borderBottom: "1px solid #e2e8f0" }}>
      <Typography fontWeight={800} mb={2}>
        {data?.name} (Subject Units)
      </Typography>

      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
        <Typography variant="caption">Course Progress</Typography>
        <Typography variant="caption" color="primary">
          {data?.subject_progress}%
        </Typography>
      </Stack>

      <LinearProgress
        variant="determinate"
        value={data?.subject_progress}
        sx={{ height: 8, borderRadius: 10 }}
      />
    </Box>

    {data?.subject_unit?.map((item:any) => (
      <Box key={item?.id || item.title}>
        {/* Unit */}
        <Box sx={{ px: 2, py: 1, bgcolor: "#f8fafc" }}>
          <Button
            fullWidth
            onClick={() => setOpen(!open)}
            endIcon={open ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            sx={{
              justifyContent: "space-between",
              textTransform: "none",
              fontWeight: 700,
            }}
          >
            Unit: {item?.title}
          </Button>
        </Box>

        <Collapse in={open}>
          {(item?.subject_chapter ?? []).map((chapter:any) => (
            <Box key={chapter.id}>
              {/* Chapter */}
              <Box sx={{ px: 2, py: 1 }}>
                <Button
                  fullWidth
                  onClick={() => handleSubjectToggle(chapter.id)}
                  endIcon={
                    subjectOpen[chapter.id]
                      ? <ExpandLessIcon />
                      : <ExpandMoreIcon />
                  }
                  sx={{
                    justifyContent: "space-between",
                    textTransform: "none",
                    fontWeight: 600,
                  }}
                >
                  {chapter.title}
                </Button>
              </Box>

              {/* Topics */}
              <Collapse in={subjectOpen[chapter.id]}>
                <List sx={{ py: 0 }}>
                  {chapter?.subject_topic?.map((topic:any,index:number) => {
                    const active = Number(activeTopic?.id) === Number(topic?.id);
                    return (
                      <ListItemButton
                        key={topic.id}
                        selected={active}
                        onClick={() => {
                          setActiveTopic(topic);
                          setActiveSession(chapter);
                          setActiveUnit(item);

                          if (isMobile) setMobileOpen(false); // ✅ close drawer on mobile
                        }}
                        sx={{
                          py: 2,
                          mx: 1,
                          my: 0.5,
                          borderRadius: 2,
                          bgcolor: active ? "#ecfeff" : "transparent",
                          borderLeft: active
                            ? "4px solid #06b6d4"
                            : "4px solid transparent",
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <Avatar
                            sx={{
                              width: 26,
                              height: 26,
                              bgcolor: topic.completed
                                ? "#dcfce7"
                                : active
                                ? "primary.main"
                                : "#e2e8f0",
                            }}
                          >
                            {topic.completed ? (
                              <CheckIcon sx={{ fontSize: 16 }} />
                            ) : (
                              <PlayArrowIcon sx={{ fontSize: 16 }} />
                            )}
                          </Avatar>
                        </ListItemIcon>

                        <ListItemText
                          primary={`${topic.title}`}
                          secondary={topic.duration}
                          primaryTypographyProps={{
                            fontWeight: active ? 700 : 500,
                            fontSize: 14,
                          }}
                          secondaryTypographyProps={{
                            fontSize: 12,
                          }}
                        />
                      </ListItemButton>
                    );
                  })}
                </List>
              </Collapse>
            </Box>
          ))}
        </Collapse>
      </Box>
    ))}
  </>
);




  return (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <AppBar
        position="static"
        color="inherit"
        elevation={0}
        sx={{ borderBottom: "1px solid #e2e8f0" }}
      >
        {/* <Toolbar sx={{ justifyContent: "space-between" }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Button
              startIcon={<ArrowBackIcon />}
              variant="outlined"
              size="small"
              sx={{ textTransform: "none", borderRadius: 2 }}
              href='/enroll-courses/'
            >
              Exit Course
            </Button>

            <Typography fontWeight={700} sx={{ display: { xs: "none", md: "block" } }}>
              {data?.name} • {`Class: ${data?.classroom}`}
            </Typography>
          </Stack>

          {activeTopic && (
            <FeedbackWidget content_object_type="topic" target_type="subject" object_id={Number(activeTopic?.id)}/>
          )}
          
        </Toolbar> */}
        <Toolbar sx={{ justifyContent: "space-between" }}>
  <Stack direction="row" spacing={2} alignItems="center">

    {/* ✅ Mobile menu button */}
    <IconButton
      onClick={() => setMobileOpen(true)}
      sx={{ display: { xs: "block", md: "none" } }}
    >
      <MenuIcon />
    </IconButton>

    <Button
      startIcon={<ArrowBackIcon />}
      variant="outlined"
      size="small"
      sx={{ textTransform: "none", borderRadius: 2 }}
      href="/enroll-courses/"
    >
      Exit Course
    </Button>

    <Typography fontWeight={700} sx={{ display: { xs: "none", md: "block" } }}>
      {data?.name} • {`Class: ${data?.classroom}`}
    </Typography>
  </Stack>

  {activeTopic && (
    <FeedbackWidget
      content_object_type="topic"
      target_type="subject"
      object_id={Number(activeTopic?.id)}
    />
  )}
</Toolbar>
      </AppBar>

      {/* Body */}
      <Box sx={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { width: 280 },
        }}
      >
        {/* Header inside drawer */}
        <Box sx={{ p: 2, bgcolor: "#0f172a", color: "white" }}>
          <Typography fontWeight={700}>{data?.name}</Typography>
        </Box>

        {renderSidebarContent(true)}
      </Drawer>
        
        {/* Sidebar */}
        <Drawer
          variant="permanent"
          sx={{
            width: 320,
            flexShrink: 0,
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              width: 320,
              position: "relative",
              borderRight: "1px solid #e2e8f0",
            },
          }}
        >
          <Box sx={{ p: 3, borderBottom: "1px solid #e2e8f0" }}>
            <Typography fontWeight={800} mb={2}>
              {data?.name} (Subject's Unit List)
            </Typography>

            <Stack
              direction="row"
              justifyContent="space-between"
              sx={{ mb: 1 }}
            >
              <Typography variant="caption">Course Progress</Typography>
              <Typography variant="caption" color="primary">
                {data?.subject_progress}%
              </Typography>
            </Stack>

            <LinearProgress
              variant="determinate"
               value={data?.subject_progress}
              sx={{ height: 8, borderRadius: 10 }}
            />
          </Box>

          {data?.subject_unit?.map((item,id)=>(

          <>
          <Box sx={{ px: 2, py: 1, bgcolor: "#f8fafc" }}>
            <Button
              fullWidth
              onClick={() => setOpen(!open)}
              endIcon={open ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              sx={{
                justifyContent: "space-between",
                textTransform: "none",
                fontWeight: 700,
              }}
            >
              Unit : {item?.title}
            </Button>
          </Box>

              <Collapse in={open} timeout="auto" unmountOnExit>

              {(item?.subject_chapter ?? []).map((chapter,index)=>(
                <>
                <React.Fragment key={chapter.id}>
                <Box sx={{ px: 2, py: 1,}}>
                <Button
                  fullWidth
                  onClick={() => handleSubjectToggle(chapter.id)}
                  endIcon={subjectOpen[chapter.id] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  sx={{
                    justifyContent: "space-between",
                    textTransform: "none",
                    fontWeight: 700,
                  }}
                >
                  {chapter?.title} 
                </Button>
              </Box>
                
                
                <Collapse in={subjectOpen[chapter.id]} timeout="auto" unmountOnExit>
                <List sx={{ flex: 1, overflowY: "auto", py: 0 }}>
                  {chapter?.subject_topic?.map((topic,index) => {
                    const active = Number(activeTopic?.id) === Number(topic.id) 
                    
                    return (
                      <ListItemButton
                        key={topic.id}
                        selected={active}
                        onClick={() => {
                          setActiveTopic(topic);
                          setActiveSession(chapter);
                          setActiveUnit(item);
                        }}
                        sx={{
                          py: 1.5,
                          borderLeft: active ? "4px solid #0f766e" : "4px solid transparent",
                          "&.Mui-selected": {
                            bgcolor: "#f0fdfa",
                          },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          {topic.completed ? (
                            <Avatar
                              sx={{
                                width: 24,
                                height: 24,
                                bgcolor: "#dcfce7",
                                color: "#16a34a",
                              }}
                            >
                              <CheckIcon sx={{ fontSize: 16 }} />
                            </Avatar>
                          ) : (
                            <Avatar
                              sx={{
                                width: 24,
                                height: 24,
                                bgcolor: active ? "primary.main" : "#e2e8f0",
                              }}
                            >
                              <PlayArrowIcon sx={{ fontSize: 16 }} />
                            </Avatar>
                          )}
                        </ListItemIcon>

                        <ListItemText
                          primary={`${topic.title}`}
                          secondary={topic.duration}
                          primaryTypographyProps={{
                            fontWeight: active ? 700 : 500,
                            fontSize: 14,
                          }}
                          secondaryTypographyProps={{
                            fontSize: 12,
                          }}
                        />
                      </ListItemButton>
                    );
                    })}
                  </List>
                </Collapse>
                    </React.Fragment>
              </>
              ))}
        </Collapse>   
        
        </>
              ))}

        </Drawer>

        {/* Main Content */}
        <Box sx={{ flex: 1, overflowY: "auto" }}>
          
          
          {/* Video Section */}
          <Box
            sx={{
              position: "relative",
              aspectRatio: "16/9",
              maxHeight: "65vh",
              bgcolor: "#0f172a",
              // border:'1px solid red',
              width:"100%",
              overflow:"hidden",
            }}
          >
         
         {!started && activeTopic && (
          <>
            <Box
              component="img"
              src={activeTopic.topic_video_thumbnail}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "content",
                opacity: 0.55,
              }}
            />
          </>
         )}
         
         {!started && (
          <>
          {/* Center Play */}
            <IconButton
            onClick={()=>setStarted(true)}
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                bgcolor: "primary.main",
                color: "white",
                width: 72,
                height: 72,
                "&:hover": { bgcolor: "primary.dark" },
              }}
            >
              <PlayArrowIcon sx={{ fontSize: 38 }} />
            </IconButton>

          </>
         )}

          

          {activeTopic  && started && (
            <>
            {/* <p>{Number(activeTopic.video_url)}</p> */}
            <HLSPlayer
              videoId={Number(activeTopic.id)}
              src={`${apiUrl}/private/stream-video/?key=${activeTopic.master_playlist}`}
              poster={activeTopic.topic_video_thumbnail}
            />
            </>
          )}  
          </Box>



          {/* Content */}
          <Box sx={{ p: { xs: 3, md: 5 } }}>

            {!activeTopic && (
              <>

              <Typography variant="h4" fontWeight={800} sx={{ mb:4}}>
                  {data?.name}
              </Typography>

              {/* Stats */}
            <Grid container spacing={2} mb={4}>
              <Grid item xs={12} sm={6} md={3} >
                  <Card elevation={0} sx={{ border: "1px solid #e2e8f0" }}>
                    <CardContent>
                      <Typography variant="caption" color="text.secondary">
                        Class Level
                      </Typography>
                      <Typography fontWeight={700}> {data?.classroom}</Typography>
                    </CardContent>
                  </Card>
                </Grid>

                {data?.duration && (
                  <Grid item xs={12} sm={6} md={3} >
                  <Card elevation={0} sx={{ border: "1px solid #e2e8f0" }}>
                    <CardContent>
                      <Typography variant="caption" color="text.secondary">
                        Total Duration
                      </Typography>
                      <Typography fontWeight={700}> {data?.duration}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                )}
                
                <Grid item xs={12} sm={6} md={3} >
                  <Card elevation={0} sx={{ border: "1px solid #e2e8f0" }}>
                    <CardContent>
                      <Typography variant="caption" color="text.secondary">
                        Academic Year
                      </Typography>
                      <Typography fontWeight={700}> {data?.year}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                {data?.totalchapters && (
                  <Grid item xs={12} sm={6} md={3} >
                  <Card elevation={0} sx={{ border: "1px solid #e2e8f0" }}>
                    <CardContent>
                      <Typography variant="caption" color="text.secondary">
                        Course Units
                      </Typography>
                      <Typography fontWeight={700}>{data?.totalchapters} Modules</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                )}
                
            </Grid>

               {/* About */}
            <Card elevation={0} sx={{ border: "1px solid #e2e8f0" }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h6" fontWeight={800} mb={2}>
                  About this subject
                </Typography>

               {data?.description && (
                <Typography color="text.secondary" paragraph>
                 {frontendStripHtmlTags(data?.description)}
                </Typography>
               )}
                

              </CardContent>
            </Card>
              </>
            )}

            {activeTopic && (
              <>
              <Stack
              direction={{ xs: "column", md: "row" }}
              justifyContent="space-between"
              spacing={3}
              mb={4}
            >
              <Box>
                <Stack direction="row" spacing={1} mb={2}>
                  <Chip label={activeSession?.title} color="success" size="small" />
                  <Chip label={activeUnit?.title} size="small" />
                </Stack>

                <Typography variant="h4" fontWeight={800}>
                  {activeTopic.title}
                </Typography>
              </Box>

              <Stack direction="row" spacing={2}>
                <Button
                  variant="outlined"
                  startIcon={<BookmarkBorderIcon />}
                  sx={{ textTransform: "none", height:'50%' }}
                  onClick={()=>bookmarkThisCourse(Number(activeTopic.id)).then(() =>
                                      toast.success("Course has been added to bookmark!")
                                    ).catch((error) => {
                                      if (error.response?.status === 400) {
                                          toast.info("This course is already bookmarked!");
                                      } else {
                                          toast.error("Something went wrong. Please try again.");
                                      }
                                      })}
                >
                  Save
                </Button>

                {/* <Button
                  variant="contained"
                  endIcon={<SkipNextIcon />}
                  sx={{ textTransform: "none", height:'50%' }}
                >
                  Next Session
                </Button> */}
              </Stack>
            </Stack>

            {/* Stats */}
            <Grid container spacing={2} mb={4}>
              <Grid item xs={12} sm={6} md={3} >
                  <Card elevation={0} sx={{ border: "1px solid #e2e8f0" }}>
                    <CardContent>
                      <Typography variant="caption" color="text.secondary">
                        Class Level
                      </Typography>
                      <Typography fontWeight={700}> {data?.classroom}</Typography>
                    </CardContent>
                  </Card>
                </Grid>

                {activeTopic?.duration && (
                  <Grid item xs={12} sm={6} md={3} >
                  <Card elevation={0} sx={{ border: "1px solid #e2e8f0" }}>
                    <CardContent>
                      <Typography variant="caption" color="text.secondary">
                        Total Duration
                      </Typography>
                      <Typography fontWeight={700}> {data?.duration}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                )}
                
                {data?.year && (
                  <Grid item xs={12} sm={6} md={3} >
                  <Card elevation={0} sx={{ border: "1px solid #e2e8f0" }}>
                    <CardContent>
                      <Typography variant="caption" color="text.secondary">
                        Academic Year
                      </Typography>
                      <Typography fontWeight={700}> {data?.year}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                )}
                
            </Grid>

            {/* About */}
            <Card elevation={0} sx={{ border: "1px solid #e2e8f0" }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h6" fontWeight={800} mb={2}>
                  About this topic
                </Typography>

                {activeTopic.topic_content && (
                  <Typography color="text.secondary" paragraph>
                  {frontendStripHtmlTags(activeTopic.topic_content)}
                </Typography>
                )}
                

                

                <Divider sx={{ my: 3 }} />

                { activeTopic.instructor && (
                  <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ bgcolor: "primary.main" }}>{getInitialsNameForAvatar(activeTopic.instructor)}</Avatar>

                  <Box>
                    <Typography fontWeight={700}>
                      {activeTopic.instructor}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Curriculum Instructor
                    </Typography>
                  </Box>
                </Stack>
                )}
                
              </CardContent>
            </Card>
              </>
            )}

          </Box>





        </Box>
      </Box>
    </Box>
  );
}