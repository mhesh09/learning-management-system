import axios from "axios";
import { useEffect,useRef } from "react";

const apiUrl = import.meta.env.VITE_API_URL;

export default function UseTrackSessionTime(){
    const startTimeRef = useRef<number>(Date.now())
    const token = localStorage.getItem("loggedIn")
      ? JSON.parse(localStorage.getItem("loggedIn")!)
      : "";
    const updateSession = async(durationSeconds) => {
        try {
            await axios.post(`${apiUrl}/lms/session/`, { durationSeconds }, {
                headers: {
                    Authorization: `Bearer ${token["access"]}`
                    }
            });
        } catch (err) {
            console.error("Failed to update user session:", err);
        }
    }

    useEffect(()=>{
        const handleUnload = () =>{
            const endTime = Date.now();
            const durationSeconds = Math.floor((endTime-startTimeRef.current)/ 1000);
            updateSession(durationSeconds)
        }

        

        window.addEventListener("beforeunload",handleUnload);
        
        return () =>{
        handleUnload();
        window.removeEventListener("beforeunload",handleUnload);
        }
    
    },[]);

    return null
}