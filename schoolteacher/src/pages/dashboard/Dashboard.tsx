// import { Box } from "@mui/material";
import AsyncLoader from "../../components/AsyncLoading";
import NewSectionTitle from "../../components/NewSectionTitle";
import useAxios from "../../hooks/useAxios";
import { RootObject } from "./interfaces/main";
// import LastActivityCard from "./components/LastActivityCard";
import ExploreCard from "../../components/ui/dashboard/ExploreCard";
import ProfileBlock from "./components/ProfileBlock";
import ProgressBlock from "./components/ProgressBlock";
import { Avatar, Box, Card, CardContent, Chip, Divider, Grid, IconButton, Stack, Typography } from "@mui/material";
import NoticeBoardBlock from "./components/NoticeBoardBlock";
import NoticeBoard from "./components/NoticeBoard";
import LearningStats from "./components/LearningStats";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import QueryBuilderIcon from '@mui/icons-material/QueryBuilder';
import GroupIcon from '@mui/icons-material/Group';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';

type ScoreItem = {
  name: string;
  value: number;
  color: string;
};


const Dashboard = () => {
  const { loading, data } = useAxios<RootObject>("/lms/dashboard/", "get");

  if (loading) return <AsyncLoader />;

  const classrooms = data?.results?.assign_class?.classroom ?? [];
  
  const scoredata:ScoreItem[] = [
  { name: "Licensed Subject", value: Number(data?.results?.subject_count), color: "#00C49F" },
  { name: "Total Videos", value: Number(data?.results?.video_count), color: "#0088FE" },
  { name: "Total Documents", value: Number(data?.results?.total_document_count), color: "#00BCD4" },
];

  const courseData = [
  { name: "Unit Plan", value: Number(data?.results?.unit_plan_count), color: "#0088FE", change: "+2.1%" },
  { name: "Project & Practice ", value: Number(data?.results?.project_practice_count), color: "#FF8042", change: "-3.5%" },
  { name: "Model Question", value: Number(data?.results?.question_count), color: "#00C49F", change: "0.00%" },
  { name: "Teaching Methods", value: Number(data?.results?.teaching_guide_count), color: "#00BCD4", change: "-5.1%" },
  { name: "Teaching Guides", value: Number(data?.results?.curriculum_count), color: "#104d55ff", change: "-5.1%" },
  { name: "Curriculum", value: Number(data?.results?.teaching_method_count), color: "#814f0eff", change: "-5.1%" },
  { name: "Syllabus", value: Number(data?.results?.syllabus_count), color: "#e9b015ff", change: "-5.1%" },
  { name: "Additional Resources", value: Number(data?.results?.additional_resources_count), color: "#1f033aff", change: "-5.1%" },
];

  function KeyValueRow({ label, value , marginvalue }: { label: string; value: string; marginvalue:string|null }) {
    return (
      <Box display="flex" gap={5} mb={1}>
        <Typography fontWeight="bold" sx={{ width: 100 }}>
          {label}:
        </Typography>
        <Typography sx={{marginTop:marginvalue}}>{value}</Typography>
      </Box>
    );
  }


  return (
    <Box>

     <Box sx={{ display: 'flex',flexWrap: "wrap", gap: 2, p: { xs: 1, md: 2 } }}>
      {/* Left Card */}
      <Card
        sx={{
          bgcolor: '#5C3DFF',
          color: 'white',
          borderRadius: 3,
          flex: {
            xs: "1 1 100%",
            sm: "1 1 calc(50% - 16px)",
            md: "1 1 calc(33.33% - 16px)",
          },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
       {/* Redacted */}
      </Card>

    {/* Second Cart */}
        {/* Left Card */}
      <Card
        sx={{
          bgcolor: '#5c40e7ff',
          color: 'white',
          borderRadius: 3,
          flex: {
            xs: "1 1 100%",
            sm: "1 1 calc(50% - 16px)",
            md: "1 1 calc(33.33% - 16px)",
          },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top left icon */}
        <IconButton
          sx={{
            position: 'absolute',
            top: 16,
            left: 16,
            bgcolor: 'rgba(255,255,255,0.2)',
            color: 'white',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
          }}
          size="small"
        >
          <GroupIcon />
        </IconButton>

        {/* Top right more icon */}
        <IconButton
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            color: 'white',
          }}
          size="small"
        >
          {/* <MoreVertIcon /> */}
        </IconButton>

        <CardContent sx={{ pt: 8, pb: 3, position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography
              sx={{ fontSize: { xs: 20, md: 32 } }}
              fontWeight="bold"
            >
              {data?.results?.video_count}
            </Typography>
            <TrendingUpIcon sx={{ fontSize: 20, opacity: 0.8 }} />
          </Box>
          <Typography variant="subtitle1" sx={{ opacity: 0.8, mt: 0.5 }}>
            Total Videos
          </Typography>
        </CardContent>

        {/* Decorative circle partial shape on top right */}
        <Box
          sx={{
            position: 'absolute',
            top: -80,
            right: -80,
            width: 180,
            height: 180,
            bgcolor: 'rgba(255,255,255,0.15)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />
      </Card>



      {/* Right Card */}
      <Card
        sx={{
          bgcolor: '#2799F3',
          color: 'white',
          borderRadius: 3,
          flex: {
            xs: "1 1 100%",
            sm: "1 1 calc(50% - 16px)",
            md: "1 1 calc(33.33% - 16px)",
          },
          position: 'relative',
          overflow: 'hidden',
          pt: 1,
        }}
      >
        {/* Top left icon */}
        <IconButton
          sx={{
            position: 'absolute',
            top: 16,
            left: 16,
            bgcolor: 'rgba(255,255,255,0.2)',
            color: 'white',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
          }}
          size="small"
        >
          <LocalLibraryIcon />
        </IconButton>

        <CardContent sx={{ pt: 6, pb: 2, position: 'relative', zIndex: 1 }}>
          <Typography
            sx={{ fontSize: { xs: 20, md: 32 } }}
            fontWeight="bold"
          >
            {data?.results?.total_document_count}
            <QueryBuilderIcon sx={{ fontSize: 20, opacity: 0.8 }} />
          </Typography>
          <Typography variant="subtitle1" sx={{ opacity: 0.8, mt: 0.5 }}>
           Total Documents
          </Typography>

          {/* Line chart style svg */}
          <Box
            component="svg"
            viewBox="0 0 150 50"
            sx={{
              width: '100%',
              height: 50,
              mt: 1.5,
              stroke: 'white',
              strokeWidth: 2,
              fill: 'none',
            }}
          >
            <polyline points="10,30 30,10 50,20 70,5 90,15 110,8 130,20 150,10" />
          </Box>

          {/* Toggle Month/Year
          <ToggleButtonGroup
            value={period}
            exclusive
            onChange={handlePeriodChange}
            size="small"
            sx={{
              mt: 1.5,
              bgcolor: 'rgba(255,255,255,0.2)',
              borderRadius: 5,
              '& .MuiToggleButton-root': {
                color: 'white',
                '&.Mui-selected': {
                  bgcolor: 'white',
                  color: '#2799F3',
                  fontWeight: 'bold',
                },
              },
            }}
          >
            <ToggleButton value="month">Month</ToggleButton>
            <ToggleButton value="year">Year</ToggleButton>
          </ToggleButtonGroup> */}
        </CardContent>

        {/* Decorative circle partial shape on top right */}
        <Box
          sx={{
            position: 'absolute',
            top: -80,
            right: -80,
            width: 180,
            height: 180,
            bgcolor: 'rgba(255,255,255,0.15)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />
      </Card>
    </Box>

      <br/>

      <Grid container spacing={2} sx={{px:2}} >
          
          <Grid item xs={12} md={5}>

                   <Card sx={{ p: 2, mb: 3 }}>

        {data?.results?.user.user_type == 'SL'?(
        <NewSectionTitle title="Welcome back!" subtitle="School Leader" />
      ):(
        <NewSectionTitle title="Welcome back!" subtitle="Teacher"/>
      )}
            <br/>
            <Box sx={{display: 'flex', justifyContent: 'center'}}>
            <Avatar
              alt="User Image"
              src={data?.results?.user?.image}
              sx={{ width: 120, height: 120,}}
            />
            </Box>
          
            <br/>
            <KeyValueRow label="Name" value={`${data?.results?.user?.full_name}`} marginvalue={'0'}/>
             
             <Box display="flex" gap={5} mb={1}>
              <Typography fontWeight="bold" sx={{ width: 100 }}>
                Email:
              </Typography>
              <Typography sx={{marginTop:0}}> {data?.results?.user?.email}{" "}
                <Chip label="Verified" color="success" size="small" sx={{ ml: 1 }} />
              </Typography>
              
            </Box>

            <KeyValueRow label="Mobile No" value={`${data?.results?.user?.phone_number}`} marginvalue={'0'}/>
            
            {classrooms.length === 0 ? (
                    <></>
                  ) : (
                    <>
                    <Box display="flex" gap={5} mb={1}>
              <Typography fontWeight="bold" >
                Assigned Class:
              </Typography>
              <Typography sx={{marginTop:0}}> 
                {classrooms?.map((room,index)=>(
                <li>{room.name}</li>
              ))}
              </Typography>              
            </Box>
                    </>
                  )}
            
      </Card>


          <Card sx={{ p: 2 }}>
            <Typography variant="subtitle2" color="text.secondary">
              Time on Site
            </Typography>
            <Typography variant="h5" sx={{ mt: 1 }}>
             {data?.results?.site_time}
            </Typography>
          </Card>


          </Grid>
              {/* First Column */}

          <Grid item md={7} sm={12} xs={12} >
            
            <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        {/* Header */}
        <Grid container justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" fontWeight={600}>
            Course Status
          </Typography>
          <Typography
            variant="body2"
            color="primary"
            sx={{ cursor: "pointer", fontWeight: 500 }}
          >
            Details →
          </Typography>
        </Grid>

        {/* Pie Chart */}
        <Box sx={{ width: "100%", height: 240,my:2 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={courseData}
                dataKey="value"
                nameKey="name"
                outerRadius={80}
                innerRadius={40}
                paddingAngle={2}
              >
                {courseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Box>

        <Divider sx={{ my: 1 }} />

        {/* Legend / Stats */}
        <Stack spacing={1.5} mt={2}>
          {courseData.map((item, index) => (
            <Grid
              container
              key={index}
              alignItems="center"
              justifyContent="space-between"
            >
              <Grid item>
                <Box display="flex" alignItems="center" gap={1.2}>
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: item.color,
                    }}
                  />
                  <Typography variant="body1" color="text.primary">
                    {item.name}
                  </Typography>                  
                </Box>
              </Grid>
              <Grid item>
                <Typography variant="body2" color="text.secondary">
                  {item.value}
                </Typography>
              </Grid>
            </Grid>
          ))}
        </Stack>
      </CardContent>
    </Card>



          </Grid>
              {/* Second Column */}
      </Grid>
    
    </Box>
  );
};

export default Dashboard;
