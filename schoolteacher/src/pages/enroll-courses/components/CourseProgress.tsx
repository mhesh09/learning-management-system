import { FC } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { Button, Chip, Grid, IconButton, LinearProgress } from "@mui/material";
import { CardActions } from "@mui/material";
import ProgressBar from "./ProgessBar";
import { Result } from "../interfaces/enrolledCourses";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@mui/material/styles";
import { useMediaQuery } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

interface Props {
  course: Result;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars

const Courses: FC<Props> = ({ course }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const progress = 20;
  
  
  
  // return (
    
  //   <Card
  //     sx={{
  //       // width: "25%",
  //       // boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)",
  //       borderRadius: "6px",
  //       border: '1px solid rgba(8, 5, 8, 0)',
  //       // display: "flex",
  //       // alignItems: "center",
  //       // justifyContent: "space-evenly",
  //       // padding: "1rem",
  //       // marginBottom: "1rem",
  //       marginTop:"1rem",
  //       marginLeft:'2rem',
  //       // paddingBottom:'1rem',
  //       // height: "120px",
  //       cursor: "pointer",         // makes it a clickable pointer
  //       "&:hover": {
  //         backgroundColor: "primary.main", // change bg on hover
  //         transform: "scale(1.05)",        // little zoom effect
  //       },
  //        transition: "all 0.3s ease",
  //     }}
  //     onClick={() => navigate(`/enroll-courses/${course.id}/start/`)}
  //   >
  //   <CardMedia
  //         component="img"
  //         sx={{
  //           width: "100%",
  //           height:'260px',
  //           objectFit: "cover",
  //           // borderRadius: "10px",
  //           // margin: 'auto',
  //         }}
  //         image={
  //           course?.subject_image 
  //             ? course?.subject_image
  //             : "/assets/inspirecourse.png"
  //         }
  //       />

  //     <CardContent sx={{ flex:'' }}>
  //             <Typography
  //               variant="h6"
  //               sx={{
  //                 color:course?.color
  //               }}
  //             >
  //               <b>{course?.name}</b> 
  //             </Typography>
  //             <Typography
  //               variant="body1"
  //               sx={{
  //                 color:course?.color,
  //                 mt:-2
  //               }}
  //             >
  //               <p>(Class: {course?.classroom})</p>
                
  //             </Typography>
              
              
  //             {/* <ProgressBar progress={course?.progress} /> */}
  //           </CardContent>

  //     {/* <CardActions>
  //           <Button
  //             sx={{
  //               width: "9rem",
  //               maxHeight: "3.375rem",
  //               backgroundColor: "#005387",
  //               borderRadius: "0.375rem",
  //               margin: 'auto',
  //             }}
  //             variant="contained"
  //             onClick={() => navigate(`/enroll-courses/${course.id}/start/`)}
  //           >
  //             View Course
  //           </Button>
  //         </CardActions> */}
  //   </Card>
  // );


  return (
    <Card
      sx={{
        borderRadius: 3,
        transition: "0.3s",
        cursor: "pointer",
        mb:2,
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: 6,
        },
      }}
    >
      {/* Thumbnail */}
      <Box
        sx={{
          position: "relative",
          height: 200,
          bgcolor: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >

        <Box
          component="img"
          sx={{
            width: 'inherit',
            height: "inherit",
            objectFit: "content",
            // borderRadius: "10px",
            // margin: 'auto',
          }}
          src={
            course?.subject_image 
              ? course?.subject_image
              : "/assets/inspirecourse.png"
          }
        />

        {/* Play Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.4)",
            opacity: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "0.3s",
            "&:hover": { opacity: 1 },
          }}
          component="a"
          href={`/enroll-courses/${course.id}/detail`}
        >
          

          <IconButton
            sx={{
              bgcolor: "white",
              "&:hover": { bgcolor: "grey.200" },
            }}
            href={`/enroll-courses/${course.id}/detail`}
          >
            <PlayArrowIcon sx={{ color: "teal" }} />
          </IconButton>
        </Box>

        {/* Progress Bar */}
        <LinearProgress
      variant="determinate"
      value={course.subject_progress}
      sx={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 6,
        zIndex: 3,
        backgroundColor: "#e5e7eb",
        "& .MuiLinearProgress-bar": {
          backgroundColor: "#10025f",
        },
      }}
    />
      </Box>

      {/* Content */}
      <CardContent>
        <Box display="flex" justifyContent="space-between" mb={1}>
          <Chip label={`Class: ${course?.classroom}`}  />
          
            <Typography
              variant="caption"
              color={course?.subject_progress === 100 ? "green" : "#10025f"}
            >
              {course?.subject_progress === 100 ? 'Completed' : <>Progress: {course?.subject_progress}%</>}
            </Typography>
          
        </Box>

        <Typography variant="h6" fontWeight={600} gutterBottom>
          {course?.name}
        </Typography>

        <Typography variant="body2" color="text.secondary">
           <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', verticalAlign: 'middle' }}>
          <PlayCircleIcon sx={{ fontSize: '1rem', mr: 0.5 }} /> {course?.total_videos} Videos 
          
          {course?.duration? 
          <>
          &nbsp;•&nbsp;
          <AccessTimeIcon sx={{ fontSize: '1rem', mr: 0.5, ml: 0.5 }} /> {course?.duration}
          </>
          :<></> }
          
        
        </Box>
        </Typography>
      </CardContent>
    </Card>
  );
};

export default Courses;
