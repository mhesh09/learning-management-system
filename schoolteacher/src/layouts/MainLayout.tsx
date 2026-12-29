import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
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
  Modal,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  Button,
  ListItemIcon,
  ListItemText,
  Avatar,
  TextField,
  Stack,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircle from "@mui/icons-material/AccountCircle";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MoreIcon from "@mui/icons-material/MoreVert";
import {
  Dashboard,
  ArrowDropDown,
  Book,
  School,
  Bookmark,
  Quiz,
  VisibilityOff,
  Visibility,
} from "@mui/icons-material";
import DrawerItem from "../components/DrawerItem";
import { useMutation, useQuery } from "react-query";
import { getUsersData, logActivity } from "../utils/queries";
import Explore from "../pages/explore/Explore";
import { toast } from "react-toastify";
import axios,{AxiosError} from "axios";
import UseTrackSessionTime from "../components/TrackSessionTime";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LockResetIcon from "@mui/icons-material/LockReset";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import ReportProblemOutlinedIcon from "@mui/icons-material/ReportProblemOutlined";
import { getInitialsNameForAvatar } from "../utils/helper";
import CloseIcon from "@mui/icons-material/Close";
import BugReportOutlinedIcon from "@mui/icons-material/BugReportOutlined";
import TitleIcon from "@mui/icons-material/Title";
import SendRoundedIcon from "@mui/icons-material/SendRounded";

const drawerWidth = 240;
interface Props {
  window?: () => Window;
  children: any;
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

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  // backgroundColor: alpha(theme.palette.common.white, 0.15),
  // "&:hover": {
  //   backgroundColor: alpha(theme.palette.common.white, 0.25),
  // },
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
  color: "#0b0a6d",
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

export default function MainLayout(props: Props) {
  const location = useLocation();
  const navigate = useNavigate();
  const { data, status } = useQuery("dashboard-data", getUsersData);
  const { window } = props;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] =
    useState<null | HTMLElement>(null);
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
  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

  const [searchInput, setSearchInput] = useState('');

  const handleChangePasswordOpen = () => setchangePasswordOpen(true);
  const handleChangePasswordClose = () => setchangePasswordOpen(false);

  const handleReportProblemOpen = () => setreportProblemOpen(true);
  const handleReportProblemClose = () => setreportProblemOpen(false);

  const handleClickShowOldPassword = () => setShowOldPassword((show) => !show);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleClickShowConfirmPassword = () => setShowConfirmPassword((show)=>!show);

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMoreAnchorEl(null);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    handleMobileMenuClose();
    // localStorage.clear();
    // navigate("/");
  };

  const handleKeyDown = (e:any) => {
    if (e.key === 'Enter' && searchInput.trim()) {
      navigate(`/enroll-courses/${encodeURIComponent(searchInput.trim())}/`);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    logActivity({
                event_type: "LOGOUT",
                metadata: { method: "Logout" },
            });
    navigate("/");
  };

  const handleMobileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMobileMoreAnchorEl(event.currentTarget);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const token = localStorage.getItem("loggedIn")
      ? JSON.parse(localStorage.getItem("loggedIn")!)
      : "";
  
  if (!token) {
    return <Navigate to="/login" replace />;
    }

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
  const drawer = (
    <div>
      <Toolbar />
      <Divider />
      <List>
        {[
          ["Dashboard", <Dashboard />, "/dashboard"],
          ["Learning Documents", <School />, "/curriculum"],
          ["Learning Videos", <Book />, "/enroll-courses"],
          ["My Bookmarks", <Bookmark />, "/my-bookmarks"],
          // ["Quiz", <Quiz />, "/quiz"],
          // ["Explore", <Explore />, "/explore"],
        ].map((e: any, idx) => {
          return (
            <DrawerItem
              key={idx}
              icon={e[1]}
              text={e[0]}
              pathName={e[2]}
              currentPathName={location.pathname}
              close={() => setMobileOpen(false)}
              // isSelected={location.pathname === e[2]}
            />
          );
        })}
      </List>
      {/* <Divider />
      <List>
        {["All mail", "Trash", "Spam"].map((text, index) => (
          <ListItem button key={text}>
            <ListItemIcon>
              {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List> */}
    </div>
  );
  // const renderMenu = (
  //   <Menu
  //     anchorEl={anchorEl}
  //     anchorOrigin={{
  //       vertical: "top",
  //       horizontal: "right",
  //     }}
  //     id={menuId}
  //     keepMounted
  //     transformOrigin={{
  //       vertical: "top",
  //       horizontal: "right",
  //     }}
  //     open={isMenuOpen}
  //     onClose={handleMenuClose}
  //   >
  //     {/* <MenuItem onClick={handleMenuClose} style={{ padding: ".5rem 1rem" }}>
  //       Profile
  //     </MenuItem>
  //     <MenuItem onClick={handleMenuClose} style={{ padding: ".5rem 1rem" }}>
  //       Profile
  //     </MenuItem> */}
  //     <MenuItem style={{ padding: ".5rem 1rem" }}>
        
  //         {/* My Account */}
        
  //     </MenuItem>
  //     <MenuItem onClick={handleChangePasswordOpen} style={{ padding: ".5rem 1rem" }}>
  //       Change Password
  //     </MenuItem>
  //     <MenuItem onClick={handleLogout} style={{ padding: ".5rem 1rem" }}>
  //       Log out
  //     </MenuItem>
  //     <Divider/>
  //     <MenuItem onClick={handleReportProblemOpen} style={{ padding: ".5rem 1rem" }}>
  //       Report a Problem
  //     </MenuItem>
  //   </Menu>
  // );

const renderMenu = (
  <Menu
    anchorEl={anchorEl}
    open={isMenuOpen}
    onClose={handleMenuClose}
    keepMounted
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "right",
    }}
    PaperProps={{
      elevation: 0,
      sx: {
        mt: 1.5,
        minWidth: 260,
        borderRadius: 3,
        overflow: "visible",
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        backdropFilter: "blur(10px)",
        "&:before": {
          content: '""',
          display: "block",
          position: "absolute",
          top: 0,
          right: 18,
          width: 12,
          height: 12,
          bgcolor: "background.paper",
          transform: "translateY(-50%) rotate(45deg)",
          borderLeft: "1px solid",
          borderTop: "1px solid",
          borderColor: "divider",
          zIndex: 0,
        },
      },
    }}
  >
    {/* Profile Header */}
    <Box
      sx={{
        px: 2,
        py: 1.5,
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        textDecoration:'none'
      }}
      component="a"
      href="/user/profile/"
    >

       {data?.results?.user?.image? 
      <Avatar src={data?.results?.user?.image} sx={{ width: 42, height: 42 }}> </Avatar>
      :
        <Avatar sx={{ width: 42, height: 42 }}>{getInitialsNameForAvatar(data?.results?.user?.full_name)}</Avatar>
      }

      {/* <Avatar sx={{ width: 42, height: 42 }}>{getInitialsNameForAvatar(data?.results?.user?.full_name)}</Avatar> */}

      <Box>
        <Typography fontWeight={700} fontSize={14} >
          My Account
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Manage your profile
        </Typography>
      </Box>
    </Box>

    <Divider />

    {/* Change Password */}
    <MenuItem
      onClick={handleChangePasswordOpen}
      sx={{
        py: 1.2,
        px: 2,
        borderRadius: 2,
        mx: 1,
        my: 0.5,
      }}
    >
      <ListItemIcon>
        <LockResetIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText primary="Change Password" />
    </MenuItem>

    {/* Report Problem */}
    <MenuItem
      onClick={handleReportProblemOpen}
      sx={{
        py: 1.2,
        px: 2,
        borderRadius: 2,
        mx: 1,
        my: 0.5,
      }}
    >
      <ListItemIcon>
        <ReportProblemOutlinedIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText primary="Report a Problem" />
    </MenuItem>

    <Divider sx={{ my: 1 }} />

    {/* Logout */}
    <MenuItem
      onClick={handleLogout}
      sx={{
        py: 1.2,
        px: 2,
        borderRadius: 2,
        mx: 1,
        mb: 1,
        color: "error.main",
      }}
    >
      <ListItemIcon>
        <LogoutRoundedIcon fontSize="small" color="error" />
      </ListItemIcon>
      <ListItemText primary="Log out" />
    </MenuItem>
  </Menu>
);

  const container =
    window !== undefined ? () => window().document.body : undefined;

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
     
      {/* Profile Header */}
    <Box
      sx={{
        px: 2,
        py: 1.5,
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        textDecoration:'none'
      }}
      component="a"
      href="/user/profile/"
    >

       {data?.results?.user?.image? 
      <Avatar src={data?.results?.user?.image} sx={{ width: 42, height: 42 }}> </Avatar>
      :
        <Avatar sx={{ width: 42, height: 42 }}>{getInitialsNameForAvatar(data?.results?.user?.full_name)}</Avatar>
      }

      {/* <Avatar sx={{ width: 42, height: 42 }}>{getInitialsNameForAvatar(data?.results?.user?.full_name)}</Avatar> */}

      <Box>
        <Typography fontWeight={700} fontSize={14} >
          My Account
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Manage your profile
        </Typography>
      </Box>
    </Box>

    <Divider />

    {/* Change Password */}
    <MenuItem
      onClick={handleChangePasswordOpen}
      sx={{
        py: 1.2,
        px: 2,
        borderRadius: 2,
        mx: 1,
        my: 0.5,
      }}
    >
      <ListItemIcon>
        <LockResetIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText primary="Change Password" />
    </MenuItem>

    {/* Report Problem */}
    <MenuItem
      onClick={handleReportProblemOpen}
      sx={{
        py: 1.2,
        px: 2,
        borderRadius: 2,
        mx: 1,
        my: 0.5,
      }}
    >
      <ListItemIcon>
        <ReportProblemOutlinedIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText primary="Report a Problem" />
    </MenuItem>

    <Divider sx={{ my: 1 }} />

    {/* Logout */}
    <MenuItem
      onClick={handleLogout}
      sx={{
        py: 1.2,
        px: 2,
        borderRadius: 2,
        mx: 1,
        mb: 1,
        color: "error.main",
      }}
    >
      <ListItemIcon>
        <LogoutRoundedIcon fontSize="small" color="error" />
      </ListItemIcon>
      <ListItemText primary="Log out" />
    </MenuItem>
    </Menu>
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <ThemeProvider
      theme={createTheme({
        typography: {
          // fontFamily: ["Poppins"].join(","),
        },
        palette: {
          primary: {
            contrastText: "#fff",
            main: "#fff",
          },
          secondary: {
            main: "#005387",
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
                backgroundColor: "#07314b",
                color: "#fff",
                "&:hover": {
                  backgroundColor: "#07314b",
                },
              },
            },
          },
        },
      })}
    >
      <UseTrackSessionTime/>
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
            <Link to="#">
              <img
                height={50}
                src="/assets/InspireNewImage.jpeg"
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
                placeholder="Search for subject"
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
                {status !== "loading" && status !== "error" ? (
                  <Typography variant="body2">
                    {data?.results?.user?.full_name} &nbsp;
                  </Typography>
                ) : (
                  <></>
                )}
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
          sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
          aria-label="mailbox folders"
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
          <Box sx={{ px: { xs: 0, md: 3 } }}>
            {props.children}
          </Box>
        </Box>
        {renderMenu}
        {renderMobileMenu}
      </Box>
      

        <Modal
  open={changePasswordOpen}
  onClose={handleChangePasswordClose}
>
  <Box
    sx={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: { xs: "92%", sm: 420 },
      bgcolor: "background.paper",
      borderRadius: 4,
      boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
      p: 3,
      outline: "none",
    }}
  >
    {/* Header */}
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      mb={2}
    >
      <Stack direction="row" spacing={1} alignItems="center">
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: 2,
            bgcolor: "#e8f0fe",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <LockResetIcon sx={{ color: "#1565c0" }} />
        </Box>

        <Box>
          <Typography variant="h6" fontWeight={700}>
            Change Password
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Keep your account secure
          </Typography>
        </Box>
      </Stack>

      <IconButton onClick={handleChangePasswordClose}>
        <CloseIcon />
      </IconButton>
    </Stack>

    <Divider sx={{ mb: 3 }} />

    {/* Form */}
    <Box component="form" onSubmit={handlePasswordChange}>
      {/* Old Password */}
      <TextField
        fullWidth
        type={showOldPassword ? "text" : "password"}
        label="Old Password"
        margin="normal"
        onChange={(e) => setOldPassword(e.target.value)}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={handleClickShowOldPassword}>
                {showOldPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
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
        }}
      />

      {/* New Password */}
      <TextField
        fullWidth
        type={showPassword ? "text" : "password"}
        label="New Password"
        margin="normal"
        onChange={(e) => setPassword(e.target.value)}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={handleClickShowPassword}>
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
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
        }}
      />

      {/* Confirm Password */}
      <TextField
        fullWidth
        type={showConfirmPassword ? "text" : "password"}
        label="Confirm Password"
        margin="normal"
        onChange={(e) => setConfirmPassword(e.target.value)}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={handleClickShowConfirmPassword}>
                {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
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
        }}
      />

      {/* Button */}
      <Button
        type="submit"
        fullWidth
        variant="contained"
        size="large"
        sx={{
          mt: 3,
          py: 1.3,
          borderRadius: 3,
          textTransform: "none",
          fontWeight: 700,
          fontSize: "15px",
          boxShadow: "0 10px 25px rgba(25,118,210,0.25)",
        }}
      >
        Update Password
      </Button>
    </Box>
  </Box>
</Modal>


    <Modal
  open={reportProblemOpen}
  onClose={handleReportProblemClose}
>
  <Box
    sx={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: { xs: "92%", sm: 500 },
      bgcolor: "background.paper",
      borderRadius: 4,
      boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
      p: 3,
      outline: "none",
    }}
  >
    {/* Header */}
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      mb={2}
    >
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 2,
            bgcolor: "#fff4e5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <BugReportOutlinedIcon sx={{ color: "#ed6c02" }} />
        </Box>

        <Box>
          <Typography variant="h6" fontWeight={700}>
            Report a Problem
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Tell us what went wrong
          </Typography>
        </Box>
      </Stack>

      <IconButton onClick={handleReportProblemClose}>
        <CloseIcon />
      </IconButton>
    </Stack>

    <Divider sx={{ mb: 3 }} />

    {/* Form */}
    <Box component="form" onSubmit={handleReportProblem}>
      {/* Title */}
      <TextField
        fullWidth
        label="Title"
        placeholder="Briefly describe the issue"
        margin="normal"
        onChange={(e) => setReportTitle(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <TitleIcon fontSize="small" />
            </InputAdornment>
          ),
        }}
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
        }}
      />

      {/* Message */}
      <TextField
        fullWidth
        multiline
        rows={6}
        label="Message"
        placeholder="Describe the problem in detail..."
        margin="normal"
        onChange={(e) => setReportMessage(e.target.value)}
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
        }}
      />

      {/* Submit */}
      <Button
        type="submit"
        fullWidth
        variant="contained"
        endIcon={<SendRoundedIcon />}
        sx={{
          mt: 3,
          py: 1.3,
          borderRadius: 3,
          textTransform: "none",
          fontWeight: 700,
          fontSize: "15px",
          boxShadow: "0 10px 25px rgba(25,118,210,0.25)",
        }}
      >
        Submit Report
      </Button>
    </Box>
  </Box>
</Modal>

    </ThemeProvider>
  );
}
