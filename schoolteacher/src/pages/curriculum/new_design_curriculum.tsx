import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  TextField,
  MenuItem,
  List,
  ListItemButton,
  ListItemText,
  Chip,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Stack,
  Paper,
  Modal,
  InputBase,
  Divider,
  Pagination,
} from "@mui/material";

import UploadFileIcon from "@mui/icons-material/UploadFile";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PrintIcon from "@mui/icons-material/Print";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import axios from "axios";
import { axiosConfig } from "../../utils/constants";
import ActionMenu from "./component/DotMenuDocument";
import PdfViewerAndPrint from "../../components/PdfDownloader";
import FeedbackWidget from "../../components/FeedBackForm";
import PdfAsImageViewer from "../../components/PdfViewer";
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import DirectionsIcon from '@mui/icons-material/Directions';

const apiUrl = import.meta.env.VITE_API_URL;

interface ApiResponse{
    count?:string;
    next?:string;
    previous?:string;
    results:{
        id?:number,
        name?:string;
        unitplan?:string;
        question?:string;
        projectpractice?:string;
        teachingmethod?:string;
        teachingguide?:string;
        additionalresources?:string;
        subject_name?:string;
        subject_classroom?:string;
        curriculum?:string;
        syllabus?:string;
        continuous_assessment_system?:string,
        syllabus_breakdown_cas_based?:string,
    }[]
}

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
    value: 'ALL',
    label: 'ALL',
  }

];

const categories_data = [
    {
      name:"Unit Plan & Lesson Plan",
      url:"unitplans"
    },
    {
      name:"Project Based Learning",
      url:"projectpractices"
    },
    {
      name:"Model Question",
      url:"questions"
    },
    {
      name:"Continuous Assessment System (CAS)",
      url:"continuousassessment"
    },
    {
      name:"Syllabus Breakdown (CAS Based)",
      url:"syllabusbreakdowncas"
    },
    {
      name:"Teaching Methods",
      url:"teachingmethods"
    },
    {
      name:"Teaching Guides",
      url:"teachingguides"
    },
    {
      name:"Curriculum",
      url:"curriculum"
    },
    {
      name:"Syllabus Breakdown (Exam Based)",
      url:"syllabus"
    },
    {
      name:"Additional Resources",
      url:"additionalresources"
    },

  ]

export default function DocumentLibrary() {  
  const [activeCategory, setActiveCategory] = useState(categories_data[0]);
  const[activeTab,setActiveTab] = useState('unitplans')
  const [loading,setLoading] = useState(false);
  const [data, setData] = useState<ApiResponse|null>(null)
  const [count,setCount] =useState(0)
  const [currentPage,setCurrentPage] = useState(1)
  const [selectedPdfUrl,setSelectedPdfUrl] = useState<string|null>(null)
  const [searchActivate,setSearchActivate] = useState(false)
  const [selectClass,setSelectClass] = useState('')
  const [searchData,setSearchData] = useState('')
  const pageSize = 10;

  const handlePdf = (url) => {
      // alert(url)
      setSelectedPdfUrl(url);
    }

  const fetchData = async (dynamicurlpath:any,page=1) => {
          setLoading(true);
          setActiveTab(dynamicurlpath);
          try{
              const response = await axios.get(`${apiUrl}/${dynamicurlpath}/?page=${page}`,axiosConfig);
              // console.log(response.data.results);
              setData(response.data);
              setCount(response.data.count)
              setCurrentPage(page)
  
          }catch(error){
              console.error("Error fetching data:", error);
              setData(null);
          }finally{
              setLoading(false);
          }
      }
  
      useEffect(()=>{
          fetchData('unitplans',1);
      },[])


      const handleNext = () => {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      fetchData(activeTab, nextPage);
    };

    const handlePrev = () => {
      if (currentPage > 1) {
        const prevPage = currentPage - 1;
        setCurrentPage(prevPage);
        fetchData(activeTab, prevPage);
      }
    }

    const handleSelectClassChange = (className:string|'') => {
      setSelectClass(className)
      searchDocument(className);
    }

    const handleSearchIcon = () =>{
      searchDocument()
    }


     const searchDocument = async(className?:string,page=1)=>{
          setLoading(true);
          setSearchActivate(true)
            try{
                if (className){
                const response = await axios.get(`${apiUrl}/${activeTab}/?search=${searchData}&className=${className}&page=${page}`,axiosConfig);   
                setData(response.data);
                setCount(response.data.count)
                }
                else{
                  const response = await axios.get(`${apiUrl}/${activeTab}/?search=${searchData}&className=${selectClass}&page=${page}`,axiosConfig);
                  setData(response.data);
                  setCount(response.data.count)
                }
                // console.log(response.data.results);
                
                setCurrentPage(page)
    
            }catch(error){
                console.error("Error fetching data:", error);
                setData(null);
            }finally{
                setLoading(false);
            }
        }


  return (
    <Box
      sx={{
        p: { xs: 1.5, md: 4 },
        // height: "auto",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >

      <Modal open={!!selectedPdfUrl} onClose={() => setSelectedPdfUrl(null)}>
      <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '90vw',
            height: '90vh',
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 2,
            overflowY: 'auto',
          }}
        >
          <IconButton
            onClick={() => setSelectedPdfUrl(null)}
            sx={{ position: 'absolute', top: 8, right: 8 }}
          >
            <CloseIcon />
          </IconButton>
      
          {/* Your PDF Viewer Here */}
          <PdfAsImageViewer pdfUrl={selectedPdfUrl!} />
        </Box>
      </Modal>



      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "start", sm: "end" }}
        spacing={2}
        mb={3}
      >
        <Box>
          <Typography variant="h5" fontWeight={800}>
            Learning Document
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage, view, and print curriculum resources.
          </Typography>
        </Box>

      </Stack>

      {/* Main Layout */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          gap: 3,
        //   overflow: "hidden",
          flexDirection: { xs: "column", lg: "row" },
          mb:1,
          overflow: "hidden",
        }}
      >
        {/* Sidebar */}
        <Card
          sx={{
            width: { xs: "100%", lg: 280 },
            borderRadius: 4,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box
            sx={{
              px: 3,
              py: 2,
              borderBottom: "1px solid #e2e8f0",
              bgcolor: "#f8fafc",
            }}
          >
            <Typography
              variant="caption"
              fontWeight={700}
              color="text.secondary"
            >
              RESOURCE CATEGORIES
            </Typography>
          </Box>

          <List sx={{ p: 1, overflowY: "auto" }}>
            {categories_data.map((item,index) => (
              <ListItemButton
                key={index}
                onClick={() => {
                  setActiveCategory(item);
                  fetchData(item.url);                  
                  setSearchData('');
                  setSelectClass('');
                }}
                selected={activeCategory === item}
                sx={{
                  borderRadius: 3,
                  mb: 0.5,
                  "&.Mui-selected": {
                    bgcolor: "#f0fdfa",
                    color: "#0f766e",
                  },
                }}
              >
                <ListItemText primary={item.name} />
                {activeCategory === item && (
                  <ChevronRightIcon fontSize="small" />
                )}
              </ListItemButton>
            ))}
          </List>
           {/* <List>
                    <ListItemButton  onClick={()=>fetchData('unitplans')}>
                      <ListItemText primary="Unit Plan & Lesson Plan" />
                    </ListItemButton>
                    <ListItemButton  onClick={()=>fetchData("projectpractices")}>
                      <ListItemText primary="Project & Practical"  />
                    </ListItemButton>          
                    <ListItemButton  onClick={()=>fetchData("questions")}>
                      <ListItemText primary="Model Question"  />
                    </ListItemButton>
                    <ListItemButton  onClick={()=>fetchData("teachingmethods")}>
                      <ListItemText primary="Teaching Methods"  />
                    </ListItemButton>
                    <ListItemButton  onClick={()=>fetchData("teachingguides")}>
                      <ListItemText primary="Teaching Guides"  />
                    </ListItemButton>
                    <ListItemButton  onClick={()=>fetchData("curriculum")}>
                      <ListItemText primary="Curriculum"  />
                    </ListItemButton>
                    <ListItemButton  onClick={()=>fetchData("syllabus")}>
                      <ListItemText primary="Syllabus"  />
                    </ListItemButton>
                    <ListItemButton  onClick={()=>fetchData("additionalresources")}>
                      <ListItemText primary="Additional Resources"  />
                    </ListItemButton>
                  </List> */}
        </Card>

        {/* Content Area */}
        <Card
          sx={{
            flex: 1,
            borderRadius: 4,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Toolbar */}
          <Typography variant="h6" fontWeight={800} sx={{p:2}}>
              {activeCategory.name}
          </Typography>

          <Paper
        component="form"
        sx={{ p: '2px 4px', display: 'flex', alignItems: 'center',
        borderBottom: "1px solid #e2e8f0",
         }}
    >
      <IconButton sx={{ p: '10px' }} aria-label="menu">
        <MenuIcon />
      </IconButton>
      <InputBase
        sx={{ ml: 1, flex: 1 }}
        placeholder="Search ..."
        inputProps={{ 'aria-label': 'search' }}
        onChange={(e)=>{setSearchData(e.target.value)}}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    searchDocument(); 
                  }
                }}
      />
      <IconButton type="button" sx={{ p: '10px' }} aria-label="search"
      onClick={handleSearchIcon}
      >
        <SearchIcon />
      </IconButton>
      <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
      
        <TextField
          select
          label="Select"
          value={selectClass}
          onChange={(e)=>handleSelectClassChange(e.target.value)}
          helperText="Please select class"
          size="small"
          // sx={{
          //   width: "150px",
          //   marginTop:'5px',
          //   "& .MuiSelect-select": {
          //     color: "#000", // text color for selected value
          //   },
          // }}
          sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 3,

            "& fieldset": {
              borderColor: "#cbd5e1", // normal
            },

            "&:hover fieldset": {
              borderColor: "#1976d2",
            },

            "&.Mui-focused fieldset": {
              borderColor: "#1976d2",
              borderWidth: 2,
            },
          },

          "& .MuiInputLabel-root": {
            color: "#64748b",
            backgroundColor: "#fff",
            px: 0.5,
          },

          "& .MuiInputLabel-root.Mui-focused": {
            color: "#1976d2",
          },
        marginTop:'20px',
        marginLeft:'10px',
        mt: { xs: 1, md: 2 },
        ml: { xs: 0, md: 1 },
        width: { xs: "100%", sm: "auto" }
        }}
        >
          {classrooms.map((option) => (
            <MenuItem key={option.value} value={option.value} sx={{color:'#0e0d0dff',p:'5px'}}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      
    
      
      <IconButton color="primary" sx={{ p: '10px' }} aria-label="directions">
        <DirectionsIcon />
      </IconButton>
      
    </Paper>

          {/* Table */}
          <Box sx={{ flex: 1, overflow: "auto" }}>
            <Box sx={{ width: "100%", overflowX: "auto" }}>
            <Table stickyHeader sx={{ minWidth: 600 }}>
              <TableHead>
                <TableRow>
                  <TableCell>Document Name</TableCell>
                  <TableCell>Class</TableCell>
                  <TableCell>Subject</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>

              {/* <TableBody>
                {rows.map((row, index) => (
                  <TableRow hover key={index}>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <DescriptionOutlinedIcon
                          fontSize="small"
                          color="action"
                        />
                        <Typography variant="body2" fontWeight={500}>
                          {row.name}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Chip label={row.class} size="small" />
                    </TableCell>

                    <TableCell>{row.subject}</TableCell>

                    <TableCell align="right">
                      <IconButton>
                        <VisibilityIcon fontSize="small" />
                      </IconButton>

                      <IconButton>
                        <PrintIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody> */}

                <TableBody>
                      {!data?.results ? 'No Data': <>
                          {data.results.map((row,index)=>(
                              <TableRow
                              // key={row.name}
                              // sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                              hover key={index}
                            >

                              <TableCell component="th" scope="row">
                              <Stack direction="row" spacing={1} alignItems="center">
                              <DescriptionOutlinedIcon
                                fontSize="small"
                                color="action"
                              />
                              <Typography variant="body2" fontWeight={500}>
                                {row.name}
                              </Typography>
                              </Stack>                              
                              </TableCell>



                              <TableCell> <Chip label={row.subject_classroom} size="small" /></TableCell>
                              <TableCell >{row.subject_name}</TableCell>
                              <TableCell align="right">                          
                                {row.unitplan? 
                                <>
                                <ActionMenu onView={() => handlePdf(row.unitplan)}
                                  printComponent={<PdfViewerAndPrint pdfUrl={row.unitplan} />}
                                  feedbackComponent={<FeedbackWidget content_object_type="unitplan"
                                    target_type="document" object_id={row.id}
                                    />}
                                  />
                                {/* <a style={{cursor:'pointer'}} onClick={() => handlePdf(row.unitplan)}><VisibilityIcon/></a>
                                <PdfViewerAndPrint pdfUrl={row.unitplan} />                       
                                <a onClick={()=>handleFeedback()} style={{ cursor: 'pointer' }}><FeedbackIcon/></a> */}
                                </>:
                              row.syllabus?
                              <>
                              <ActionMenu onView={() => handlePdf(row.syllabus)}
                                  printComponent={<PdfViewerAndPrint pdfUrl={row.syllabus} />}
                                  feedbackComponent={<FeedbackWidget content_object_type="syllabus"
                                    target_type="document" object_id={row.id}
                                    />}
                                  />
                              </>:
                              row.continuous_assessment_system?
                              <>
                              <ActionMenu onView={() => handlePdf(row.continuous_assessment_system)}
                                  printComponent={<PdfViewerAndPrint pdfUrl={row.continuous_assessment_system} />}
                                  feedbackComponent={<FeedbackWidget content_object_type="continuousassessmentsystem"
                                    target_type="document" object_id={row.id}
                                    />}
                                  />
                              </>:
                              row.syllabus_breakdown_cas_based?
                              <>
                              <ActionMenu onView={() => handlePdf(row.syllabus_breakdown_cas_based)}
                                  printComponent={<PdfViewerAndPrint pdfUrl={row.syllabus_breakdown_cas_based} />}
                                  feedbackComponent={<FeedbackWidget content_object_type="syllabusbreakdowncasbased"
                                    target_type="document" object_id={row.id}
                                    />}
                                  />
                              </>:
                              row.question?
                              <>
                              <ActionMenu onView={() => handlePdf(row.question)}
                                  printComponent={<PdfViewerAndPrint pdfUrl={row.question} />}
                                  feedbackComponent={<FeedbackWidget content_object_type="question"
                                    target_type="document" object_id={row.id}
                                    />}
                                  />
      
                              {/* <a style={{cursor:'pointer',marginRight:'10px'}} onClick={() => handlePdf(row.question)}><VisibilityIcon/></a> 
                              <a onClick={()=> downloadPdf(row.question)} style={{ cursor: 'pointer' }}><FileDownloadIcon/></a> */}
                              </>:
                              row.projectpractice?
                              <>
                              <ActionMenu onView={() => handlePdf(row.projectpractice)}
                                  printComponent={<PdfViewerAndPrint pdfUrl={row.projectpractice} />}
                                  feedbackComponent={<FeedbackWidget content_object_type="projectpractice"
                                    target_type="document" object_id={row.id}
                                    />}
                                  />
                              {/* <a style={{cursor:'pointer',marginRight:'10px'}} onClick={() => handlePdf(row.projectpractice)}><VisibilityIcon/></a>                                             
                              <a onClick={()=> downloadPdf(row.projectpractice)} style={{ cursor: 'pointer' }}><FileDownloadIcon/></a> */}
                              
                              </>:
                              row.teachingmethod?
                              <>
                              <ActionMenu onView={() => handlePdf(row.teachingmethod)}
                                  printComponent={<PdfViewerAndPrint pdfUrl={row.teachingmethod} />}
                                  feedbackComponent={<FeedbackWidget content_object_type="teachingmethod"
                                    target_type="document" object_id={row.id}
                                    />}
                                  />
                              {/* <a style={{cursor:'pointer',marginRight:'10px'}} onClick={() => handlePdf(row.teachingmethod)}><VisibilityIcon/></a> 
                              <PdfViewerAndPrint pdfUrl={row.teachingmethod} /> */}
                              </>
                              :                       
                              row.teachingguide?
                              <>
                              <ActionMenu onView={() => handlePdf(row.teachingguide)}
                                  printComponent={<PdfViewerAndPrint pdfUrl={row.teachingguide} />}
                                  feedbackComponent={<FeedbackWidget content_object_type="teachingguide"
                                    target_type="document" object_id={row.id}
                                    />}
                                  />
                              {/* <a style={{cursor:'pointer',marginRight:'10px'}} onClick={() => handlePdf(row.teachingguide)}><VisibilityIcon/></a> 
                              <a onClick={()=> downloadPdf(row.teachingguide)} style={{ cursor: 'pointer' }}><FileDownloadIcon/></a> */}
                              </>:
                              row.curriculum?
                              <>
                              <ActionMenu onView={() => handlePdf(row.curriculum)}
                                  printComponent={<PdfViewerAndPrint pdfUrl={row.curriculum} />}
                                  feedbackComponent={<FeedbackWidget content_object_type="curriculum"
                                    target_type="document" object_id={row.id}
                                    />}
                                  />
                              {/* <a style={{cursor:'pointer',marginRight:'10px'}} onClick={() => handlePdf(row.curriculum)}><VisibilityIcon/></a>
                              <a onClick={()=> downloadPdf(row.curriculum)} style={{ cursor: 'pointer' }}><FileDownloadIcon/></a>  */}
                              </>:
                              row.additionalresources?
                              <>
                              <ActionMenu onView={() => handlePdf(row.additionalresources)}
                                  printComponent={<PdfViewerAndPrint pdfUrl={row.additionalresources} />}
                                  feedbackComponent={<FeedbackWidget content_object_type="additionalresources"
                                    target_type="document" object_id={row.id}
                                    />}
                                  />
                              {/* <a style={{cursor:'pointer',marginRight:'10px'}} onClick={() => handlePdf(row.additionalresources)}><VisibilityIcon/></a> 
                              <PdfViewerAndPrint pdfUrl={row.additionalresources} /> */}
                              </>:'Curriculum'
                              }</TableCell>
                              </TableRow>
                        ))}
                          
                      
                      </>}
                      </TableBody>
            </Table>
            </Box>
          </Box>

          {/* Footer */}
          <Paper
            elevation={0}
            sx={{
              px: 3,
              py: 2,
              borderTop: "1px solid #e2e8f0",
              bgcolor: "#f8fafc",
            }}
          >

            {/* {searchActivate?(
                  <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                spacing={2}
              >
                <Typography variant="body2" color="text.secondary">
                  Showing <b>1</b> to <b>8</b> of <b>433</b> results
                </Typography>

                <Stack direction="row" spacing={1}>
                  <Button size="small" variant="outlined">
                    Prev
                  </Button>
                  <Button size="small" variant="outlined">
                    Next
                  </Button>
                </Stack>
              </Stack>
              ):(
                    <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  spacing={2}
                >
                  <Typography variant="body2" color="text.secondary">
                    Showing <b>{currentPage}</b> to <b>{pageSize}</b> of <b>433</b> results
                  </Typography>

                  <Stack direction="row" spacing={1}>
                    <Button size="small" variant="outlined" onClick={handlePrev}
                    disabled={currentPage === 1}>
                      Prev
                    </Button>
                    <Button size="small" variant="outlined" onClick={handleNext} >
                      Next
                    </Button>
                  </Stack>
                </Stack>
              )} */}

                <Box display="flex" justifyContent="center" mt={2}>
                  {searchActivate?(
                    <Pagination count={Math.ceil(count/pageSize)} 
                  page={currentPage} onChange={(event,page)=>searchDocument('',page)} style={{ marginTop: "10px" }} />
                  ):(
                    <Pagination count={Math.ceil(count/pageSize)} 
                  page={currentPage} onChange={(event,page)=>fetchData(activeTab,page)} style={{ marginTop: "10px" }} />
                  )}
                        </Box>

            
          </Paper>
        </Card>
      </Box>
    </Box>
  );
}