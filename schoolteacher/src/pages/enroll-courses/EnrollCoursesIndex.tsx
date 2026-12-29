import { Box, Grid, LinearProgress, MenuItem, Select, Typography } from "@mui/material";
import { useQuery } from "react-query";
import AsyncLoader from "../../components/AsyncLoading";
import NewSectionTitle from "../../components/NewSectionTitle";
import { getEnrolledSubjects } from "../../utils/queries";
import CourseProgress from "./components/CourseProgress";
import { useParams } from "react-router-dom";
import useAxios from "../../hooks/useAxios";
import { Root } from "./interfaces/courseStart";
// import CoursesTabs from "./partials/CoursesTabs";
import FilterListIcon from "@mui/icons-material/FilterList";
import { useState } from "react";
import ProgressBar from "./components/ProgessBar";

const classrooms = [
  {
    value: '1',
    label: 'One',
  },
  {
    value: '2',
    label: 'Two',
  },
  {
    value: '3',
    label: 'Three',
  },
  {
    value: '4',
    label: 'Four',
  },
  {
    value: '5',
    label: 'Five',
  },
  {
    value: '6',
    label: 'Six',
  },
  {
    value: '7',
    label: 'Seven',
  },
  {
    value: '8',
    label: 'Eight',
  },
  {
    value: '9',
    label: 'Nine',
  },
  {
    value: '10',
    label: 'Ten',
  },
  {
    value: 'All Class',
    label: 'All Class',
  },

];

const EnrollCoursesIndex = () => {
  // const [value, setValue] = useState(0);
  const { coursename } = useParams();
  const [filter, setFilter] = useState("ALL");
  const { isLoading, data } = useQuery(["enrolled-courses",filter], ()=>getEnrolledSubjects(filter));
  

  if (isLoading) return <AsyncLoader />;

  console.log(data?.results);

  return (
    <>
        <Box
            display="flex"
            flexDirection={{ xs: "row", sm: "row" }}
            justifyContent="space-between"
            alignItems="center"
            mb={4}
            gap={2}
            sx={{p:{xs:1}}}
          >
            <Box>
              <NewSectionTitle title="Learning Videos" />
              <Typography variant="body2" color="text.secondary">
                Access all interactive video modules
              </Typography>
            </Box>
    
            {/* Filter */}
            <Box display="flex" alignItems="center" gap={1} sx={{mt:{xs:5}}}>
              <FilterListIcon />
              <Select
                size="small"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                sx={{
                // Apply padding to the text area inside the border
                '& .MuiSelect-select': {
                  padding: '5px',
                },
                // Ensure the border (fieldset) is always visible and not hidden by padding
                '& .MuiOutlinedInput-notchedOutline': {
                  border: '1px solid rgba(0, 0, 0, 0.23)', // Default color
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'black', // Border color on hover
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'primary.main', // Border color when focused/active
                  borderWidth: '2px',
                },
              }}
              >
                <MenuItem value="ALL" sx={{p:'5px'}}>ALL</MenuItem>
                {classrooms.map((item,index)=>(
                  <MenuItem value={item.value} sx={{p:'5px'}}>{item.label}</MenuItem>
                ))}
              </Select>
            </Box>
          
          
          </Box>

     

      <Box sx={{ marginBottom: "1rem" }} />
     
      <Grid container spacing={1} sx={{p:{xs:2}}} >
        {/* <ProgressBar progress={20} /> */}
        {data?.results?.map((e, idx) => (
          <Grid item key={idx} xs={12} sm={6} md={4}>
        <CourseProgress course={e} key={idx} />
        </Grid>
      ))}
      </Grid>
      
      

    </>

  );
};

export default EnrollCoursesIndex;
