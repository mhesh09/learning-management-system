import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  Divider,
  Stack,
  Paper,
  InputAdornment,
  IconButton,
  Alert,
  CircularProgress,
} from "@mui/material";

import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import { useMutation } from "react-query";
import { attemptlogin, logActivity } from "../../utils/queries";
import axios from "axios";
import { Navigate } from "react-router-dom";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const[email,setEmail] = useState("");
  const[password,setPassword]=useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isValidToken,setIsValidToken] = useState(null);

  const apiUrl = import.meta.env.VITE_API_URL;

  const loginMutation = useMutation(attemptlogin)

  const handleSubmit = (event:React.FormEvent) => {
          event.preventDefault()
          console.log("Email:",email);
          // console.log("Password:",password);
          setIsLoading(true);
          const data = loginMutation.mutate({
              email:email,
              password:password,
          });
      }

    const login = () => {
            // console.log(JSON.stringify(loginMutation.data?.data));
            localStorage.setItem("loggedIn", JSON.stringify(loginMutation.data?.data));
            window.location.href = `/dashboard`;
        }

    useEffect(() => {
    if (loginMutation.isSuccess) {
        logActivity({
            event_type: "LOGIN",
            metadata: { method: "Correct Credential" },
        });
        login();
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
        }
    }, [loginMutation.isSuccess]);

    if (loginMutation.error) {
        setTimeout(()=>{
            setIsLoading(false);
            setIsError(true);
        },5000);
    }
    
        useEffect(()=>{
            const token = JSON.parse(localStorage.getItem("loggedIn") || '{}')?.access || "";
            
            if(!token){
                setIsValidToken(false);
                return;
            }
    
            const response = axios.post(`${apiUrl}/token/verify/`, { token })
                .then(response => {
                    // Token is valid
                    setIsValidToken(true);
                })
                .catch(error => {
                    // Token is invalid or expired
                    setIsValidToken(false)
                    localStorage.clear();
                });
    
          },[])
    
          if (isValidToken) return <Navigate to="/dashboard" replace />




  return (
    <Box
      sx={{
        minHeight: "100vh",
        // bgcolor: "#f8fafc",
      }}
    >
      <Grid container sx={{ minHeight: "100vh" }}>
        {/* Left Side */}
        <Grid
          item
          xs={0}
          lg={6}
          sx={{
            display: { xs: "none", lg: "flex" },
          }}
        >
        {/* Redacted */}
        </Grid>

        {/* Right Side */}
        <Grid
          item
          xs={12}
          lg={6}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: { xs: 3, sm: 6 },
            position: "relative",
          }}
        >
          <Box sx={{ width: "100%", maxWidth: 460 }}>
            {/* Mobile Logo */}
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
              mb={5}
              sx={{ display: { xs: "flex", lg: "none" } }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: "#020331",
                  borderRadius: 1.5,
                  display: "grid",
                  placeItems: "center",
                  color: "white",
                }}
              >
                <ShieldOutlinedIcon fontSize="small" />
              </Box>

              <Typography variant="h6" fontWeight={800}>
                Inspire
              </Typography>
            </Stack>

           
            {/* Heading */}
            <Box mb={4}>
                 {isError && (
                    <Alert severity="info">Email or Password mismatched.</Alert>  
                    )}
              <Typography variant="h4" fontWeight={700} mb={1}>
                Log in to your account
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Welcome back! Please enter your details.
              </Typography>
            </Box>

             <Box component="form" onSubmit={handleSubmit}>
            {/* Form */}
            <Stack spacing={3}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={email} 
                onChange={(e)=> setEmail(e.target.value)}
              />

              <TextField
                fullWidth
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                        edge="end"
                      >
                        {showPassword ? (
                          <VisibilityOffOutlinedIcon />
                        ) : (
                          <VisibilityOutlinedIcon />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                onChange={(e)=> setPassword(e.target.value)}
              />

              <Stack
                direction="row"
                justifyContent="end"
                alignItems="center"
                flexWrap="wrap"
                gap={1}
              >
                {/* <FormControlLabel
                  control={<Checkbox />}
                  label="Remember me"
                /> */}

                <Link href="send/mail/forgot/password" underline="hover" color="primary">
                  Forgot password?
                </Link>
              </Stack>

              <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    disabled={isLoading}
                    sx={{
                        py: 1.4,
                        borderRadius: 2,
                        fontWeight: 700,
                        textTransform: "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 1,
                    }}
                    >
                    Log in

                    {isLoading && (
                        <CircularProgress
                        size={18}
                        thickness={5}
                        sx={{ color: "white" }}
                        />
                    )}
                    </Button>
            </Stack>
            </Box>
          </Box>
         
        </Grid>
      </Grid>
    </Box>
  );
}