const token = localStorage.getItem("loggedIn")
  ? JSON.parse(localStorage.getItem("loggedIn")!)
  : "";
export const ROOTURL = "http://localhost:3001";

export const BASEURL = import.meta.env.VITE_API_URL;;

export const axiosConfig = {
  baseURL: BASEURL,
  headers: { Authorization: `Bearer ${token["access"]}` },
};

export const axiosConfigMultiPart = {
  baseURL: BASEURL,
  headers: { Authorization: `Bearer ${token["access"]}` },
  "Content-Type": "multipart/form-data",
};

export const COLORS = {
  primary: "#005387",
  accent: "#003455",
};


export type EventType =
  | "LOGIN"
  | "LOGOUT"
  | "VIDEO_PLAY"
  | "VIDEO_COMPLETE"
  | "DOCUMENT_OPEN"
  | "PASSWORD_CHANGE";


export const textFieldStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 3,

    "& fieldset": {
      borderColor: "#cbd5e1",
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
};