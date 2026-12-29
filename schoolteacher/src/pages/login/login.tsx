import * as React from 'react';
import { useState,useEffect } from 'react';
import {Box,TextField,Button,Typography,Container,Paper,ThemeProvider, Link, Alert} from "@mui/material";
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import {useMutation} from "react-query";
import axios,{AxiosResponse} from 'axios';
import { Navigate } from 'react-router-dom';
import './login.css';
import { EventType } from '../../utils/constants';
import { logActivity } from '../../utils/queries';
interface UserData{
    email:string;
    password:string;
}

const apiUrl = import.meta.env.VITE_API_URL;

const attemptlogin = async(userData:UserData): Promise<AxiosResponse<unknown>> => {
    const response = await axios.post(`${apiUrl}/login/`,userData);
    return response
}

const spinnerStyle = {
    border: "4px solid rgba(0,0,0,0.1)",
    borderLeftColor: "#000",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    animation: "spin 1s linear infinite",
  };

// The useMutation hook is used for actions like creating, updating, or deleting data.

export default function LoginForm()
{
    const[email,setEmail] = useState("");
    const[password,setPassword]=useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isValidToken,setIsValidToken] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    const loginMutation = useMutation(attemptlogin,
    //     {
    //     onSuccess:(data) =>{
    //         logActivity({
    //         event_type: "LOGIN",
    //         metadata: {
    //             method: "password",
    //         },
    //         });
    //     login();
    //     setTimeout(()=>{
    //     setIsLoading(false);
    //     },2000);    
    //     }
    // }
);


    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleSubmit = (event:React.FormEvent) => {
        event.preventDefault()
        // console.log("Email:",email);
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
        window.location.href = `/lms/dashboard`;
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

    const error: any = loginMutation.error;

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
        <Box sx={{mt:1}}>
            
        <Container component="main" maxWidth="xs" sx={{mt:3,display: "block"}}>
            <Paper elevation={3} sx={{p:4,mt:8,borderRadius:2}}>
                {isError && (
                <Alert severity="info">Email or Password mismatched.</Alert>  
                )}
                <Box sx={{display:"flex",justifyContent:'center',alignItems:'center',mb:2}} >
                   
                <img src="/assets/InspireNewImage.jpeg" alt="logo" width="200" height="100" />
                </Box>
                <Typography variant='h5' align="center" gutterBottom>
                    Login
                </Typography>
                <Box component="form" onSubmit={handleSubmit} sx={{mt:2}} >
                    <TextField fullWidth label="Email" variant='outlined' margin="normal" type='email'
                    value={email} onChange={(e)=> setEmail(e.target.value)} sx={{mb:2}}
                    />
                    <FormControl fullWidth variant="outlined">
                        <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
                        <OutlinedInput        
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
                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                        }
                        label="Password"
                        onChange={(e)=> setPassword(e.target.value)}                        
                        />
                    </FormControl>
                <Button type="submit" fullWidth variant='contained' sx={{mt:3}}>Login
                {isLoading && (
                <span
                className="spinner"
                style={{
                  marginLeft:'5px',
                  width: '20px',
                  height: '20px',
                  border: '3px solid #ccc',
                  borderTop: '3px solid #000',
                  borderRadius: '50%',
                  display: 'inline-block',
                  animation: 'spin 1s linear infinite',
                }}
              />
            )}
                </Button>
                </Box>
                <br/>
                <Box sx={{display:"flex",justifyContent:'center',alignItems:'center'}} >
                <Link href="send/mail/forgot/password" underline="none">
                    Forgot Password
                </Link>
                    
                </Box>
                
            </Paper>
        </Container>
        
        </Box>

        
        
    )

}