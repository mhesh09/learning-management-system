import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { Box, CardActions, Dialog, DialogContent, Fade, IconButton } from "@mui/material";
import { FC, useState } from "react";
import { Result } from "../interfaces/bookmarks";
import LinkButton from "../../../components/ui/linkbutton";
import Button from '@mui/material/Button';
import axios from "axios";
import { axiosConfig } from "../../../utils/constants";
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';
import HLSPlayer from "../../enroll-courses/hls";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from '@mui/icons-material/Delete';

interface Props {
  result: Result;
}

const apiUrl = import.meta.env.VITE_API_URL;

const BookmarkCard: FC<Props> = ({ result }) => {
  const courseImageResult =
    result.course_topic?.subject_chapter?.subject_unit?.course?.unit_image;
  const image =
    courseImageResult && courseImageResult.length > 0
      ? courseImageResult[0].image
      : "/assets/inspirebookmarks.png";
  const navigate = useNavigate();
  const removeBookMark = async(bookmark_id?:number)=>{
    if(bookmark_id){
      await axios.post(
        'lms/bookmarks/delete/',
        { bookmark_id },
        axiosConfig 
      );
    }
  }
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  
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
        
        {/* Redacted */}

        <CardContent sx={{ p: 1.5 }}>
          <div style={{display:"flex",justifyContent:"space-between"}}>
              <Typography variant="subtitle1" noWrap>
              {result?.course_topic?.title}
              </Typography>
              <IconButton
                onClick={()=>{
                removeBookMark(result.id).then(()=>{
                navigate(0);
                })
              }}
               sx={{
                color: "text.secondary", // normal color
                cursor: "pointer",
                "&:hover": {
                  color: "#5f0505ff", // change color on hover
                },
              }}
              >
                <DeleteIcon/>
              </IconButton>
              
          </div>
          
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
          <HLSPlayer src={`${apiUrl}/private/stream-video/?key=${result?.course_topic?.master_playlist}`} poster={result?.course_topic?.topic_video_thumbnail} />

        </DialogContent>
      </Dialog>
    </>
   
  );
};

export default BookmarkCard;
