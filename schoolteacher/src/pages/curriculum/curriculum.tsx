import React, {useState,useRef,useEffect} from "react"
import axios from "axios"
import {List,ListItem,ListItemText,Paper,Pagination,
    Typography,CircularProgress,Button,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,
    Modal,
    IconButton,Box,
    InputBase,
    Divider,
    TextField,
    MenuItem} from "@mui/material";
import { makeStyles } from "@mui/styles";
import PdfAsImageViewer from "../../components/PdfViewer";
import CloseIcon from '@mui/icons-material/Close';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { axiosConfig } from "../../utils/constants";
import PdfViewerAndPrint from "../../components/PdfDownloader";
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import DirectionsIcon from '@mui/icons-material/Directions';
import { feedbackCreate } from "../../utils/queries";
import FeedbackIcon from '@mui/icons-material/Feedback';
import FeedbackWidget from "../../components/FeedBackForm";
import ActionMenu from "./component/DotMenuDocument";

const useStyles = makeStyles({
    listItem: {
      "&:hover": {
        backgroundColor: "lightgray",
        cursor: "pointer",
      },
    },
  });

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
    }[]
}

interface PdfViewerProps{
    pdfUrl:string;
}

const apiUrl = import.meta.env.VITE_API_URL;

const Curriculum =() =>{

    const[activeTab,setActiveTab] = useState('unitplans')
    const [loading,setLoading] = useState(false);
    const [data, setData] = useState<ApiResponse|null>(null)
    const [selectedPdfUrl,setSelectedPdfUrl] = useState<string|null>(null)
    const [count,setCount] =useState(0)
    const [currentPage,setCurrentPage] = useState(1)
    const pageSize = 10;
    const classes = useStyles();
    const [showPdfViewer, setShowPdfViewer] = useState(false);
    const [selectClass,setSelectClass] = useState('')
    const [searchData,setSearchData] = useState('')
    const [searchActivate,setSearchActivate] = useState(false)
    

    const handleClick = () => setShowPdfViewer(true);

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

    const handlePdf = (url) => {
      // alert(url)
      setSelectedPdfUrl(url);
    }

    const downloadPdf = async (pdfUrl) => {
      const response = await fetch(pdfUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const parts = response.url.split('/');
      const filename = parts[parts.length - 1];

      const a = document.createElement('a');
      a.href = url;
      a.download = filename; // Optional: customize the filename
      a.click();
    
      window.URL.revokeObjectURL(url);
    };

    const handleFeedback = () =>{
      // feedbackCreate({
      // "content_object_type": "unitplan",
      // "target_type":"document",
      // "object_id": 10,
      // "rating": 5,
      // "comment": "Hello"
      // })
      // <FeedbackWidget/>
    }


return (
    <div style={{ display: "flex", height: "80vh" }}>
      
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


    {/* Left Sidebar */}
    <Paper style={{ width: "250px", padding: "10px" }}>
        <List>
          <ListItem className={classes.listItem} onClick={()=>fetchData('unitplans')}>
            <ListItemText primary="Unit Plan & Lesson Plan" />
          </ListItem>
          {/* Redacted */}
        </List>
      </Paper>
    
    {/* Main Content */}
    <Paper 
    // style={{ flex: 1, marginLeft: "10px", padding: "10px"}}
    sx={{ 
    flex: 1, 
    marginLeft: "10px", 
    padding: "10px",
    display: "flex",
    flexDirection: "column" 
  }}
    >
        <Typography variant="h6">
            {activeTab ==="unitplans" ? "Unit Plans & Lesson Plan": 
            activeTab === "projectpractices"?"Project & Practical":
            activeTab === "questions"?"Questions":
            activeTab === "teachingmethods"?"Teaching Methods":
            activeTab === "teachingguides"?"Teaching Guides":
            activeTab === "curriculum"?"Curriculum":
            activeTab === "syllabus"?"Syllabus":
            activeTab === "additionalresources"?"Additional Resources":""}
            </Typography>
        <br/>

        
        <Paper
      component="form"
      sx={{ p: '2px 4px', display: 'flex', alignItems: 'center',
        //  width: '100%',
        // mb:2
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
          sx={{
            width: "150px",
            marginTop:'5px',
            "& .MuiSelect-select": {
              color: "#000", // text color for selected value
            },
          }}
        >
          {classrooms.map((option) => (
            <MenuItem key={option.value} value={option.value} sx={{ml:'5px',color:'#0e0d0dff'}}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      
    
      
      <IconButton color="primary" sx={{ p: '10px' }} aria-label="directions">
        <DirectionsIcon />
      </IconButton>
      
    </Paper>

          {/* <br/> */}

        {loading ? (
          <CircularProgress />
        ) : (
          <>
            
            <TableContainer component={Paper} sx={{ mt: 2 }}>
                <Table sx={{}} aria-label="simple table">
                <TableHead>
                <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Class</TableCell>
                    <TableCell align="right">Subject</TableCell>
                    <TableCell align="right">File</TableCell>
                </TableRow>
                </TableHead>
                <TableBody>
                {!data?.results ? 'No Data': <>
                    {data.results.map((row)=>(
                        <TableRow
                        key={row.name}
                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                      >
                        <TableCell component="th" scope="row">
                        {row.name}
                        
                        </TableCell>
                        <TableCell >{row.subject_classroom}</TableCell>
                        <TableCell align="right">{row.subject_name}</TableCell>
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
                        {/* <a style={{cursor:'pointer',marginRight:'10px'}} onClick={() => handlePdf(row.syllabus)}><VisibilityIcon/></a>
                        <a onClick={()=> downloadPdf(row.syllabus)} style={{ cursor: 'pointer' }}><FileDownloadIcon/></a>             */}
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
            </TableContainer>

                 <Box display="flex" justifyContent="center" mt={2}>
            {searchActivate?(
              <Pagination count={Math.ceil(count/pageSize)} 
            page={currentPage} onChange={(event,page)=>searchDocument('',page)} style={{ marginTop: "10px" }} />
            ):(
              <Pagination count={Math.ceil(count/pageSize)} 
            page={currentPage} onChange={(event,page)=>fetchData(activeTab,page)} style={{ marginTop: "10px" }} />
            )}
                  </Box>
          </>
        )}

 
      </Paper>


    </div>
)
}




export default Curriculum