import { Box, Button, Container, Paper, TextField, Typography } from "@mui/material";
import { useState } from "react";
import axios,{AxiosResponse} from "axios";
import { useMutation } from "react-query";
import { toast, ToastContainer } from "react-toastify";
import ToastComponent from "../../components/Toast";
import { useNavigate } from "react-router-dom";

interface FormData{
    email:string;
}

const apiUrl = import.meta.env.VITE_API_URL;;

const sendmailforgotpassword = async(userData:FormData):Promise<AxiosResponse<unknown>> =>{
    const response = await axios.post(`${apiUrl}/user/forgot/password/`,userData);
    return response
}


export default function SendMailForgetPassword(){
    const navigate = useNavigate()

    const[email,setEmail] = useState("");
    const[submitDisable,setSubmitDisable] = useState(false)

    const sendForgotMailMutation = useMutation({
        mutationFn: sendmailforgotpassword,

        onSuccess:() => {
            toast.success("Successfully! Email Sent", {
            position: "top-right",
            autoClose: 3000, // Closes after 3 seconds
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "light",
          });

          setTimeout(()=>{
                navigate("/login",{replace:true})
          },3000);

        },

        onError:(error:any) => {
             toast.error(
                error?.response?.data?.email?.[0] ||
                "Failed to send email",
                {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    theme: "light",
                }
            );

            setSubmitDisable(false);
        }

    });

    const handleSubmit = (event:React.FormEvent) =>{
        event.preventDefault()
        setSubmitDisable(true)
        sendForgotMailMutation.mutate({
            email:email,
        });
    }


return(
    <Box sx={{mt:1}}>
        <Container component="main" maxWidth="xs" sx={{mt:3,display: "block"}}>
            <Paper elevation={3} sx={{p:4,mt:8,borderRadius:2}}>
                <Box sx={{display:"flex",justifyContent:'center',alignItems:'center',mb:2}} >
                <img src="/assets/InspireNewImage.jpeg" alt="logo" width="200" height="100" />
                </Box>
                <Typography variant='h5' align="center" gutterBottom>
                    Forgot Password
                </Typography>
                <Box component="form" onSubmit={handleSubmit} sx={{mt:2}} >
                    <TextField fullWidth label="Email" variant='outlined' margin="normal" type='email'
                    value={email} onChange={(e)=> setEmail(e.target.value)} sx={{mb:2}}
                    />
                <Button type="submit" disabled={submitDisable} fullWidth variant='contained' sx={{mt:3}}>Submit</Button>
                </Box>
            </Paper>           
        </Container>
        <ToastContainer />
        </Box>
)
}