import { BookmarkOutlined } from "@mui/icons-material";
import { Box, Button, Card, CardContent, CardMedia, Chip, Container, Dialog, DialogContent, Divider, Fade, Grid, IconButton, Typography } from "@mui/material";
import { FC, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { CourseChapter, CourseTopic } from "./interfaces/courseStart";
import { JolPlayer } from "jol-player";
import axios from "axios";
import { axiosConfig } from "../../utils/constants";
import HLSPlayer from "./hls";
import parse from 'html-react-parser';
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VideoThumbnailCard from "../../components/VideoThumbnail";


interface Props {
  contents: CourseTopic[];
  chaptercontents: CourseChapter[];
  coursedata:any
}

const CourseStart: FC<Props> = ({ contents ,chaptercontents, coursedata }) => {
  const apiUrl = import.meta.env.VITE_API_URL;

  const { courseid } = useParams();

  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  
  let currentCourse: CourseTopic | undefined;

  let currentChapter:CourseChapter | undefined;

  currentCourse = contents.find((content) => `${content.id}` === courseid);

  currentChapter = chaptercontents.find((content)=>`${content.id}` === courseid);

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

  // const videoURL = `${apiUrl}/private/stream-video/?key=${currentCourse?.master_playlist}`;

  function KeyValueRow({ label, value , marginvalue }: { label: string; value: string; marginvalue:string|null }) {
  return (
    <Box display="flex" gap={2} mb={1}>
      <Typography fontWeight="bold" sx={{ width: 100 }}>
        {label}:
      </Typography>
      <Typography sx={{marginTop:marginvalue}}>{parse(value)}</Typography>
    </Box>
  );
}


function AvailableUnit({label}:{label:string}){
  return(
    <Chip label={label} variant="outlined" />
  )
}

function stripHtmlTags(text: string) {
  return text.replace(/<[^>]*>/g, "").trim();
}


  return (
    <>
     
      {courseid?(
        <>
         <Typography variant="h5" gutterBottom>
        Chapter Details: 
      </Typography>
      
      <Divider sx={{mb:1}}/>
      
      <KeyValueRow label="Chapter" value={`${currentChapter?.title}`} marginvalue={'0'}/>
      <KeyValueRow label="Description" value={`${stripHtmlTags(currentChapter?.chapter_description)}`} marginvalue={'0'}/>

      <br/>

      <Typography variant="h5" gutterBottom>
        Videos: 
      </Typography>
      <Divider/>
      <Container sx={{py:4}}>
          <Grid container spacing={3}>
          {currentChapter?.subject_topic?.map((topic) => (
            <Grid item xs={12} sm={6} md={4} key={topic.id}>
              <VideoThumbnailCard  title={topic.title}
              thumbnail={topic.topic_video_thumbnail}
              videoUrl={`${apiUrl}/private/stream-video/?key=${topic?.master_playlist}`}
              topicid={topic.id}
              />
              </Grid>
            ))}
          </Grid>
      </Container>
        </>
        ):(
          
          <Card>
        <CardContent sx={{ margin: "1.5rem" }}>
          
          <Grid container>
            
            <Grid item md={6}>
                      <Typography variant="h6" style={{ fontWeight: 700 }}>
                    <u>Basic Course Details</u>
                  </Typography>
                  <br/>

                  <KeyValueRow label="Name" value={`${coursedata.name}`} marginvalue={'0'}/>
                  <KeyValueRow label="Class" value={`${coursedata.classroom}`} marginvalue={'0'}/>
                  <KeyValueRow label="Duration" value={`${coursedata.duration} min`} marginvalue={'0'}/>
                  <KeyValueRow label="Year" value={`${coursedata.year}`} marginvalue={'0'} />
                  <KeyValueRow label="Description" value={`${coursedata.description}`} marginvalue={'-15px'} />

                  <br/>
                  <Typography variant="h6" style={{ fontWeight: 700 }}>
                    Course Units
                  </Typography>

                  {coursedata?.subject_unit.map((row,key)=>(
                    <>
                    <AvailableUnit label={row?.title}/>
                    </>
                  ))}
            </Grid>


            <Grid item md={6}>

                  <div style={{maxWidth:'350px',height:'300px',border:'1px solid #c0c0c0',borderRadius:'14px'}}>
                    {coursedata?.subject_image?(
                      <>
                        <img src={coursedata?.subject_image} style={{ width: '100%',height: '100%',objectFit:'cover'}}/>
                      </>
                    ):(
                      <>
                        <img src="/assets/inspirecourse.png" style={{ width: '100%',height: '100%',objectFit:'cover'}}/>
                      </>
                      
                    )}

                    
                  </div>

            </Grid>


          </Grid>
         

           
          
          
            {/* <div>
             
            </div>
          */}
         
         
        


          


        </CardContent>
      </Card>

        )}

       


      
    </>
  );
};

export default CourseStart;
