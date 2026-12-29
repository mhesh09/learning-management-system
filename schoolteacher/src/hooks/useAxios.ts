import { useEffect, useState } from "react";
import axios, { AxiosRequestConfig } from "axios";
import { BASEURL, ROOTURL } from "../utils/constants";

const useAxios = <T extends any>(url: string, method: string, options?: AxiosRequestConfig) => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<T>();

  const token = localStorage.getItem("loggedIn")
    ? JSON.parse(localStorage.getItem("loggedIn")!)
    : "";

  // Function to refresh the JWT
  const refreshJWT = async () => {
    try {
      const response = await axios.post(BASEURL + "/user/refresh/", {
        "refresh": token["refresh"]
      }
      , {headers : {Authorization: `Bearer ${token["access"]}`}}
      )
      if(response){
        window.location.href = ROOTURL + "/login";
      }
      localStorage.setItem('loggedIn', response.data);
    } 
    catch (error) {
      console.error(error);
    }
  };

  const fetchApi = () => {
    axios({
      method: method,
      url: url,
      baseURL: BASEURL,
      headers: { Authorization: `Bearer ${token["access"]}` },
      ...options,
    })
      .then((response) => {
        setLoading(false);
        setData(response.data);
      })
      .catch(async (e) => {
        console.log(e);
        if(e.response.status === 401){
          refreshJWT();
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchApi();
  }, [url]);

  return { loading, data, fetchApi, token};

};

export default useAxios;

