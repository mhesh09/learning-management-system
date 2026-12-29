import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { styled } from "@mui/material/styles";
import {
  createTheme,
  Divider,
  List,
  ThemeProvider,
  Drawer,
  CssBaseline,
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  InputBase,
  Badge,
  MenuItem,
  Menu,
  Container,
  ListItemButton,
  ListItem,
  ListItemText,
  ListItemIcon,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Modal,
  TextField,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircle from "@mui/icons-material/AccountCircle";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MoreIcon from "@mui/icons-material/MoreVert";
import { ArrowDropDown, Quiz, SlowMotionVideo, VisibilityOff } from "@mui/icons-material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Root } from "../pages/enroll-courses/interfaces/courseStart";
import { COLORS } from "../utils/constants";
import useAxios from "../hooks/useAxios";
import { RootObject } from "../pages/dashboard/interfaces/main";
import "./layout.css";
import Visibility from "@mui/icons-material/Visibility";
import { useMutation } from "react-query";
import axios,{AxiosError} from "axios";
import { toast } from "react-toastify";
import { logActivity } from "../utils/queries";

const drawerWidth = 300;
interface Props {
  // window?: () => Window;
  children: any;
  data: Root;
}

interface ChangePasswordForm{
  new_password:string;
  confirm_password:string;
  old_password:string;
}

interface ReportProblemForm{
  subject:string;
  message:string;
}

const apiUrl = import.meta.env.VITE_API_URL;

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  border: "1px solid #005387",
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(3),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#FDB913",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "50ch",
    },
  },
}));

export default function CourseLayout(props: Props) {
  // const { data, token } = useAxios<Root>(`/courses/${id}/`, "get");
  const navigate = useNavigate();
  const location = useLocation();
  const { courseid, id, type } = useParams();
  // const { window } = props;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] =
    useState<null | HTMLElement>(null);
  const [index, setIndex] = useState<number>();
  const { loading, data } = useAxios<RootObject>("/lms/dashboard/", "get");
  const [changePasswordOpen, setchangePasswordOpen] = useState(false);
  const [reportProblemOpen, setreportProblemOpen] = useState(false);
  const[oldpassword,setOldPassword] = useState("");
  const[password,setPassword] = useState("");
  const[confirmPassword,setConfirmPassword] = useState("");
  const[showOldPassword,setShowOldPassword] = useState(false);
  const[showPassword,setShowPassword] = useState(false);
  const[showConfirmPassword,setShowConfirmPassword] = useState(false);
  const[reportTitle,setReportTitle] = useState("")
  const[reportMessage,setReportMessage] = useState("")
  
  const handleClickShowOldPassword = () => setShowOldPassword((show) => !show);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleClickShowConfirmPassword = () => setShowConfirmPassword((show)=>!show);

  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

  const handleChangePasswordOpen = () => setchangePasswordOpen(true);
  const handleChangePasswordClose = () => setchangePasswordOpen(false);

  const handleReportProblemOpen = () => setreportProblemOpen(true);
  const handleReportProblemClose = () => setreportProblemOpen(false);
  const [searchInput, setSearchInput] = useState('');



  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMoreAnchorEl(null);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    handleMobileMenuClose();
  };

  const handleMobileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMobileMoreAnchorEl(event.currentTarget);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && searchInput.trim()) {
      navigate(`/enroll-courses/${encodeURIComponent(searchInput.trim())}/`);
    }
  };

  const token = localStorage.getItem("loggedIn")
    ? JSON.parse(localStorage.getItem("loggedIn")!)
    : "";

  const changePasswordMutation = useMutation(async(userData:ChangePasswordForm):Promise<{message:string}>=>{
    const response = await axios.post(`${apiUrl}/user/password/update/`,userData,
      {
      headers: {
        Authorization: `Bearer ${token["access"]}`
      }
    }
  );
    return response.data;
},{
    onSuccess: (data) =>{
        toast.success(data.message, {
            position: "top-right",
            autoClose: 3000, // Closes after 3 seconds
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "light",
          });
        
        localStorage.clear();
        logActivity({
                  event_type: "PASSWORD_CHANGE",
                  metadata: { method: "Change by self" },
              });
        navigate("/");
    },

    onError:(error:AxiosError<{message?:string}>) =>{

        const errorMessage = error.response?.data?.message || "Something went wrong."

        toast.error(errorMessage, {
            position: "top-right",
            autoClose: 3000, // Closes after 3 seconds
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "light",
          });
    }

})


const reportProblemMutation = useMutation(async(userData:ReportProblemForm):Promise<{message:string}>=>{
  const response = await axios.post(`${apiUrl}/lms/support/ticket/`,userData,
    {
    headers: {
      Authorization: `Bearer ${token["access"]}`
    }
  }
);
  return response.data;
},{
  onSuccess: (data) =>{
      toast.success(data.message, {
          position: "top-right",
          autoClose: 3000, // Closes after 3 seconds
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "light",
        });
      setreportProblemOpen(false);
      // setTimeout(() => {
      // navigate("/");
      // }, 5000);
  },

  onError:(error:AxiosError<{message?:string}>) =>{

      const errorMessage = error.response?.data?.message || "Something went wrong."

      toast.error(errorMessage, {
          position: "top-right",
          autoClose: 3000, // Closes after 3 seconds
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "light",
        });
  }

})



const handlePasswordChange = (event:React.FormEvent) =>{
  event.preventDefault()
  
  const data = changePasswordMutation.mutate({
    old_password:oldpassword,  
    new_password:password,
    confirm_password:confirmPassword,
     
  });
}


const handleReportProblem = (event:React.FormEvent) =>{
  event.preventDefault()
  
  const data = reportProblemMutation.mutate({
    subject:reportTitle,
    message:reportMessage, 
  });
}


  const menuId = "primary-search-account-menu";

  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    // width: 400,
    bgcolor: 'background.paper',
    // border: '2px solid #000',
    boxShadow: 24,
    p: 4,
  };

  const renderMenu = (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      id={menuId}
      keepMounted
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={isMenuOpen}
      onClose={handleMenuClose}
    >
      {/* <MenuItem style={{ padding: ".5rem 1rem" }}>
        <a
          href="https://sajiloshikshya.com/register"
          style={{
            padding: "",
            textDecoration: "none",
            color: "rgb(0, 83, 135)",
          }}
        >
          My Account
        </a>
      </MenuItem> */}
      <MenuItem onClick={handleChangePasswordOpen} style={{ padding: ".5rem 1rem" }}>
        Change Password
      </MenuItem>
      <MenuItem onClick={handleLogout} style={{ padding: ".5rem 1rem" }}>
        Log out
      </MenuItem>
      <Divider/>
      <MenuItem onClick={handleReportProblemOpen} style={{ padding: ".5rem 1rem" }}>
        Report a Problem
      </MenuItem>
    </Menu>
  );

  const container = window?.document.body;
  // window !== undefined ? () => window().document.body : undefined;

  const mobileMenuId = "primary-search-account-menu-mobile";
  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMoreAnchorEl}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      id={mobileMenuId}
      keepMounted
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={isMobileMenuOpen}
      onClose={handleMobileMenuClose}
    >
      {/* <MenuItem>
        <IconButton
          size="large"
          aria-label="show 17 new notifications"
          color="inherit"
        >
          <Badge variant="dot" color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>
        <span style={{ marginRight: "12px" }}>Notifications</span>
      </MenuItem>
      <MenuItem onClick={handleProfileMenuOpen}>
        <IconButton
          size="large"
          aria-label="account of current user"
          aria-controls="primary-search-account-menu"
          aria-haspopup="true"
          color="inherit"
        >
          <AccountCircle />
        </IconButton>
        <span style={{ marginRight: "12px" }}>Profile</span>
      </MenuItem> */}
      <MenuItem onClick={handleChangePasswordOpen} style={{ padding: ".5rem 1rem" }}>
        Change Password
      </MenuItem>
      <MenuItem onClick={handleLogout} style={{ padding: ".5rem 1rem" }}>
        Log out
      </MenuItem>
      <Divider/>
      <MenuItem onClick={handleReportProblemOpen} style={{ padding: ".5rem 1rem" }}>
        Report a Problem
      </MenuItem>
    </Menu>
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const drawer = (
    <div>
      <Toolbar />
      <Divider />
      <List sx={{ color: "white", backgroundColor: COLORS.primary }}>
        <ListItem disablePadding>
            <ListItemButton>
              {/* <ListItemIcon>
                <InboxIcon />
              </ListItemIcon> */}
              <ListItemText primary={`${props.data?.name} (Subject's Unit List)`} />
            </ListItemButton>
          </ListItem>
          <Divider />
        {props.data?.subject_unit?.map((e, idx) => {
          return (
            <div key={idx} style={{ paddingBottom: 32 }}>
              <Accordion
                  key={idx}
                  sx={{
                    borderRadius: "0 !important",
                    backgroundColor: COLORS.primary,
                    color: "white",
                    borderBottom: "1px solid white",
                  }}
                  disableGutters={true}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon color="primary"/>}
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                    sx={{
                      borderBottom: "1px solid white",
                    }}
                  >
                    <Typography>{e?.title}</Typography>
                  </AccordionSummary>
              {e?.subject_chapter?.map((ch, idx) => (
                  <AccordionDetails key={ch?.id} sx={{ padding: "0" }}>
                      <ListItemButton
                        sx={{
                          // for changing background when active
                          backgroundColor:
                            courseid === `${ch?.id}`
                              ? "#003455"
                              : COLORS.primary,
                          color: "white",
                          "&:hover": {
                            backgroundColor: COLORS.accent,
                            color: "white",
                          },
                        }}
                        onClick={() =>
                          navigate(
                            `/enroll-courses/${props.data.id}/start/${ch?.id}`
                          )
                        }
                        key={idx}
                      >
                        <ListItemIcon>
                          <SlowMotionVideo
                            sx={{
                              color: "white",
                            }}
                          />
                        </ListItemIcon>
                        <ListItemText primary={ch?.title} color="primary" />
                      </ListItemButton>
                    </AccordionDetails>
                  
                
              ))}
              </Accordion> 
               
            </div>






            // <div key={idx} style={{ paddingBottom: 32 }}>
            //   <ListItem
            //     // secondaryAction="Level 1"
            //     sx={{ borderBottom: "1px solid white" }}
            //   >
            //     <ListItemText
            //       primaryTypographyProps={{
            //         fontWeight: "bold",
            //       }}
            //       primary={e.title}
            //     />
            //   </ListItem>
            //   {e?.subject_chapter?.map((ch, idx) => (
            //     <Accordion
            //       key={idx}
            //       sx={{
            //         borderRadius: "0 !important",
            //         backgroundColor: COLORS.primary,
            //         color: "white",
            //         borderBottom: "1px solid white",
            //       }}
            //       disableGutters={true}
            //     >
            //       <AccordionSummary
            //         expandIcon={<ExpandMoreIcon color="primary" />}
            //         aria-controls="panel1a-content"
            //         id="panel1a-header"
            //         sx={{
            //           borderBottom: "1px solid white",
            //         }}
            //       >
            //         <Typography>{ch?.title}</Typography>
            //       </AccordionSummary>
            //       {ch?.subject_topic?.map((topic, idx) => (
            //         <AccordionDetails key={topic?.id} sx={{ padding: "0" }}>
            //           <ListItemButton
            //             sx={{
            //               // for changing background when active
            //               backgroundColor:
            //                 courseid === `${topic?.id}`
            //                   ? "#003455"
            //                   : COLORS.primary,
            //               color: "white",
            //               "&:hover": {
            //                 backgroundColor: COLORS.accent,
            //                 color: "white",
            //               },
            //             }}
            //             onClick={() =>
            //               navigate(
            //                 `/enroll-courses/${props.data.id}/start/${topic?.id}`
            //               )
            //             }
            //             key={idx}
            //           >
            //             <ListItemIcon>
            //               <SlowMotionVideo
            //                 sx={{
            //                   color: "white",
            //                 }}
            //               />
            //             </ListItemIcon>
            //             <ListItemText primary={topic?.title} color="primary" />
            //           </ListItemButton>
            //         </AccordionDetails>
            //       ))}
                  
            //     </Accordion>
            //   ))}
              
               
            // </div>
          );
        })}
        
      </List>
    </div>
  );

  return (
    <ThemeProvider
      theme={createTheme({
        palette: {
          primary: {
            contrastText: "#fff",
            main: "#fff",
          },
        },
        components: {
          MuiMenu: {
            styleOverrides: {
              list: {
                color: "#005387",
              },
            },
          },
          MuiMenuItem: {
            styleOverrides: {
              root: {
                padding: 0,
              },
            },
          },

          MuiButton: {
            styleOverrides: {
              root: {
                backgroundColor: "#005387",
                "&:hover": {
                  backgroundColor: "#07314b",
                },
              },
            },
          },
        },
      })}
    >
      <Box sx={{ display: "flex" }}>
        <CssBaseline />
        <AppBar
          position="fixed"
          sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, color: "#005387" }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { sm: "none" } }}
            >
              <MenuIcon />
            </IconButton>
            <Link to="/dashboard">
              <img
                height={50}
                src="https://www.inspireief.com/wp-content/uploads/2025/01/cropped-InspireNewImage.jpeg"
                alt="logo"
                style={{ margin: 5 }}
              />
            </Link>
            <Box sx={{ flexGrow: 1 }} />
            <Search>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search for subject "
                inputProps={{ "aria-label": "search" }}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </Search>
            <Box sx={{ flexGrow: 1 }} />
            <Box sx={{ display: { xs: "none", md: "flex" } }}>
              {/* <IconButton
                size="large"
                aria-label="show 17 new notifications"
                color="inherit"
              >
                <Badge color="error" variant="dot">
                  <NotificationsIcon />
                </Badge>
              </IconButton> */}
              <IconButton
                disableRipple
                size="large"
                edge="end"
                aria-label="account of current user"
                aria-controls={menuId}
                aria-haspopup="true"
                onClick={handleProfileMenuOpen}
                color="inherit"
              >
                <Typography variant="body2">
                  {data?.results?.user?.full_name}&nbsp;
                </Typography>
                <AccountCircle />
                <ArrowDropDown />
              </IconButton>
            </Box>
            <Box sx={{ display: { xs: "flex", md: "none" } }}>
              <IconButton
                size="large"
                aria-label="show more"
                aria-controls={mobileMenuId}
                aria-haspopup="true"
                onClick={handleMobileMenuOpen}
                color="inherit"
              >
                <MoreIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>
        <Box
          component="nav"
          sx={{
            width: { sm: drawerWidth },
            flexShrink: { sm: 0 },
          }}
        >
          {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
          <Drawer
            container={container}
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true, // Better open performance on mobile.
            }}
            sx={{
              display: { xs: "block", sm: "none" },
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: drawerWidth,
              },
            }}
          >
            {drawer}
          </Drawer>
          <Drawer
            variant="permanent"
            PaperProps={{ elevation: 2 }}
            sx={{
              display: { xs: "none", sm: "block" },
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: drawerWidth,
                backgroundColor: "#005387",
              },
            }}
            open
          >
            {drawer}
          </Drawer>
        </Box>
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            paddingY: 3,
            width: { sm: `calc(100% - ${drawerWidth}px)` },
          }}
        >
          <Toolbar />
          <Container maxWidth="lg">{props.children}</Container>
        </Box>
        {renderMenu}
        {renderMobileMenu}
      </Box>

      <Modal
        open={changePasswordOpen}
        onClose={handleChangePasswordClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        sx={{ zIndex: 1300 }}
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
           Change Password
          </Typography>
          <br/>
          <Box component="form" onSubmit={handlePasswordChange} >
         
         
          <FormControl fullWidth variant="outlined"
           sx={{
                "& .MuiInputLabel-root": {
                  color: "#07314b",
                  zIndex: 1, // 👈 fix overlap
                  backgroundColor: "white", // 👈 makes label visible over border
                  px: 0.5,
                },
              }}
          >
                <InputLabel htmlFor="outlined-adornment-password">
                Old Password
                </InputLabel>
                <OutlinedInput
                  sx={{      
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "gray",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "blue",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#07314b",
                  },
                }}
                id="outlined-adornment-password"
                type={showOldPassword?'text':'password'}
                endAdornment={
                    <InputAdornment position="end">
                        <IconButton
                        aria-label={
                            showOldPassword ? 'hide the password' : 'display the password'
                        }
                        onClick={handleClickShowOldPassword}
                        edge="end">
                            {showOldPassword?<VisibilityOff/>:<Visibility/>}
                        </IconButton>
                    </InputAdornment>
                }
                label="Password"
                onChange={(e)=>setOldPassword(e.target.value)}
                />
            </FormControl>
            <br/>
            <br/>
          <FormControl fullWidth variant="outlined"
           sx={{
                "& .MuiInputLabel-root": {
                  color: "#07314b",
                  zIndex: 1, // 👈 fix overlap
                  backgroundColor: "white", // 👈 makes label visible over border
                  px: 0.5,
                },
              }}
          >
                <InputLabel htmlFor="outlined-adornment-password">
                Password
                </InputLabel>
                <OutlinedInput
                sx={{      
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "gray",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "blue",
                      },
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#07314b",
                      },
                    }}
                id="outlined-adornment-password"
                type={showPassword?'text':'password'}
                endAdornment={
                    <InputAdornment position="end">
                        <IconButton
                        aria-label={
                            showPassword ? 'hide the password' : 'display the password'
                        }
                        onClick={handleClickShowPassword}
                        edge="end">
                            {showPassword?<VisibilityOff/>:<Visibility/>}
                        </IconButton>
                    </InputAdornment>
                }
                label="Password"
                onChange={(e)=>setPassword(e.target.value)}
                />
            </FormControl>
                <br/>
                <br/>
            <FormControl fullWidth variant="outlined"
              sx={{
                  "& .MuiInputLabel-root": {
                    color: "#07314b",
                    zIndex: 1, // 👈 fix overlap
                    backgroundColor: "white", // 👈 makes label visible over border
                    px: 0.5,
                  },
                }}
            >
                <InputLabel htmlFor="outlined-adornment-password">
                Confirm Password
                </InputLabel>
                <OutlinedInput
                 sx={{      
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "gray",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "blue",
                      },
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#07314b",
                      },
                    }}
                id="outlined-adornment-password"
                type={showConfirmPassword?'text':'password'}
                endAdornment={
                    <InputAdornment position="end">
                        <IconButton
                        aria-label={
                            showConfirmPassword? 'hide the password':'show the password'
                        }
                        onClick={handleClickShowConfirmPassword}
                        edge="end">
                        {showConfirmPassword?<VisibilityOff/>:<Visibility/>}
                        </IconButton>
                    </InputAdornment>
                }
                label="Confirm Password"
                onChange={(e)=>setConfirmPassword(e.target.value)}
                />
            </FormControl>
            
            <Button type="submit" fullWidth variant='contained' sx={{mt:3}}>Submit</Button>

        </Box>

        </Box>
      </Modal>


    
      <Modal
        open={reportProblemOpen}
        onClose={handleReportProblemClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        sx={{ zIndex: 1300 }}
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
           Report Problem
          </Typography>
          <br/>
          <Box component="form" onSubmit={handleReportProblem} >
         
         
          <FormControl fullWidth variant="outlined">
                <InputLabel htmlFor="outlined-adornment-password">
                Title
                </InputLabel>
                <OutlinedInput
                id="outlined-adornment-password"
                type='text'
                endAdornment={
                    <InputAdornment position="end">
                        <IconButton edge="end">
                        </IconButton>
                    </InputAdornment>
                }
                label="Title"
                onChange={(e)=>setReportTitle(e.target.value)}
                />
            </FormControl>
            <br/>
            <br/>
          <FormControl fullWidth variant="outlined">
                <InputLabel htmlFor="outlined-adornment-password">
                Message
                </InputLabel>
                <OutlinedInput
                multiline
                rows={10}
                onChange={(e)=>setReportMessage(e.target.value)}
                />
            </FormControl>               
            
            <Button type="submit" fullWidth variant='contained' sx={{mt:3}}>Submit</Button>



        </Box>



        </Box>
      </Modal>


    </ThemeProvider>
  );
}
