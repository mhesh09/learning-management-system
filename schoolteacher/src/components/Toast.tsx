import { toast, ToastContainer } from "react-toastify";

interface ToastProps{
    msg:boolean;
}

const showSuccessToast = () =>{
    toast.success("Success Message!", {
        position: "top-right",
        autoClose: 3000, // Closes after 3 seconds
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
      });
}


const showErrorToast = () => {
    toast.error("Failed to fetch data!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
}

export default function ToastComponent({msg}:ToastProps){
    alert('Hello');
    if(msg){
        showSuccessToast();
    }
    else{
        showErrorToast();
    }
    return(
    <ToastContainer />
)
}