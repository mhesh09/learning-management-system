import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Box, Button, Container, FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput, Paper, TextField, Typography } from "@mui/material"
import axios, { AxiosError, AxiosResponse } from "axios";
import { useState } from "react";
import { useMutation } from "react-query";
import { useNavigate } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

interface FormData{
    new_password:string;
    confirm_password:string;
    key:string;
}

const apiUrl = import.meta.env.VITE_API_URL;


export default function ForgotPassword()
{
    const [searchParams] = useSearchParams();
    const key = searchParams.get("key") || "default";
    const navigate = useNavigate();
    
    const[password,setPassword] = useState("");
    const[confirmPassword,setConfirmPassword] = useState("");
    const[showPassword,setShowPassword] = useState(false);
    const[showConfirmPassword,setShowConfirmPassword] = useState(false);
    
    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleClickShowConfirmPassword = () => setShowConfirmPassword((show)=>!show);

    const resetPasswordMutation = useMutation(async(userData:FormData):Promise<{message:string}>=>{
        const response = await axios.post(`${apiUrl}/user/reset/password/`,userData);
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
            
            setTimeout(() => {
            navigate("/");
            }, 5000);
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

    const handleSubmit = (event:React.FormEvent) =>{
        event.preventDefault()
        
        const data = resetPasswordMutation.mutate({
            new_password:password,
            confirm_password:confirmPassword,
            key:key,
        });
    }

    return(
        <Box>
            <Container component="main" maxWidth="xs" sx={{mt:3,display: "block"}}>
                <Paper elevation={3} sx={{p:4,mt:8,borderRadius:2}}>
                    <Box sx={{display:"flex",justifyContent:'center',alignItems:'center',mb:2}}>
                    <img src="/assets/InspireNewImage.jpeg" alt="logo" width="200" height="100" />
                    </Box>
                    <Typography variant='h5' align="center" gutterBottom>
                        Reset Password
                    </Typography>
                    <Box component="form" onSubmit={handleSubmit} >
                        <FormControl fullWidth variant="outlined">
                            <InputLabel htmlFor="outlined-adornment-password">
                            Password
                            </InputLabel>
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
                        <FormControl fullWidth variant="outlined">
                            <InputLabel htmlFor="outlined-adornment-password">
                            Confirm Password
                            </InputLabel>
                            <OutlinedInput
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
                </Paper>
            </Container>
        </Box>
    )
}