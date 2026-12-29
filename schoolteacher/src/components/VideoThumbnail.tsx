import React, { useState } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Dialog,
  DialogContent,
  Box,
  Fade,
} from "@mui/material";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import CloseIcon from "@mui/icons-material/Close";
import HLSPlayer from "../pages/enroll-courses/hls";
import BookmarkAddIcon from "@mui/icons-material/BookmarkAdd";
import axios from "axios";
import { axiosConfig } from "../utils/constants";
import { toast } from "react-toastify";
import FeedbackIcon from '@mui/icons-material/Feedback';
import ActionMenu from "../pages/curriculum/component/DotMenuDocument";
import FeedbackWidget from "./FeedBackForm";

interface VideoThumbnailCardProps {
  title: string;
  thumbnail: string;
  videoUrl: string;
  topicid:Number;
}

const VideoThumbnailCard: React.FC<VideoThumbnailCardProps> = ({
  title,
  thumbnail,
  videoUrl,
  topicid,
}) => {
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
 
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

  return (
    <>
      <Card
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        sx={{
          position: "relative",
          borderRadius: 3,
          overflow: "hidden",
          cursor: "pointer",
          boxShadow: 3,
          "&:hover": { boxShadow: 6 },
          width: 320,
        }}
      >
        <Box sx={{ position: "relative" }}>
          {/* Thumbnail */}
         <CardMedia
          component="img"
          image={thumbnail ? thumbnail : '/assets/inspirecourse.png'}
          alt={title}
          sx={{
            width: "100%",
            aspectRatio: "16 / 9",  // keeps width:height ratio
            objectFit: "contain",
            backgroundColor: "#fffefef3", // optional for empty space background
            filter: hover ? "brightness(60%)" : "brightness(90%)",
            transition: "0.3s ease",
          }}
        />

          {/* Hover overlay */}
          <Fade in={hover}>
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                bgcolor: "rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconButton
                onClick={() => setOpen(true)}
                sx={{ color: "white", fontSize: 60 }}
              >
                <PlayCircleOutlineIcon sx={{ fontSize: 60 }} />
              </IconButton>

              {/* <IconButton
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  color: "white",
                }}               
                onClick={() => {
                  bookmarkThisCourse(Number(topicid)).then(() =>
                    toast.success("Course has been added to bookmark!")
                  ).catch((error) => {
                    if (error.response?.status === 400) {
                        toast.info("This course is already bookmarked!");
                    } else {
                        toast.error("Something went wrong. Please try again.");
                    }
                    });
                }}
              >
                <BookmarkAddIcon sx={{ mr: 1 }} />
              </IconButton> */}

            </Box>
          </Fade>
        </Box>

        <CardContent sx={{ p: 1.5}}>
            <Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <Typography variant="subtitle1">
                {title}
              </Typography>
              
              <ActionMenu  onBookmark={()=>bookmarkThisCourse(Number(topicid)).then(() =>
                    toast.success("Course has been added to bookmark!")
                  ).catch((error) => {
                    if (error.response?.status === 400) {
                        toast.info("This course is already bookmarked!");
                    } else {
                        toast.error("Something went wrong. Please try again.");
                    }
                    })}
                  feedbackComponent={<FeedbackWidget content_object_type="topic"
                            target_type="subject" object_id={Number(topicid)}
                            />}
                    />


            </Box>

          
        </CardContent>
      
      </Card>

    

      {/* Video Dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="md"
        fullWidth
      >
         {/* Cross button */}
        <IconButton
          aria-label="close"
          onClick={() => setOpen(false)}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
            zIndex: 1,
          }}
        >
          <CloseIcon />
        </IconButton>

        <DialogContent sx={{ p: 0, position: "relative" }}>
          {/* <video
            src={videoUrl}
            controls
            autoPlay
            style={{ width: "100%", height: "100%", borderRadius: "8px" }}
          /> */}
          <HLSPlayer videoId={Number(topicid)} src={videoUrl} poster={thumbnail} />

        </DialogContent>
      </Dialog>
    </>
  );
};

export default VideoThumbnailCard;
