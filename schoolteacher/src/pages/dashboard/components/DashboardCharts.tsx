import { Card, CardContent, Typography, Box } from "@mui/material";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useEffect, useState } from "react";

const data = [
  { value: 20 },
  { value: 40 },
  { value: 30 },
  { value: 50 },
  { value: 70 },
  { value: 100 },
];

export default function DashboardCards() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    
    const fetchWeather = async () =>{
    
        if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
        
            const res = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
             );
            const data = await res.json();
            console.log(data.current_weather)
            setWeather(data.current_weather);
        
        
        });
        }
    
        // Fetch weather + location info from OpenWeatherMap
        
    }


    fetchWeather()

  }, []);
  
  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
      }}
    >
      {/* Total Order Card */}
      <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="subtitle2" color="text.secondary">
            Licensed Course
          </Typography>
          <Typography variant="h4" fontWeight="bold">
            10
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              mt: 1,
            }}
          >
            <Box
              sx={{
                backgroundColor: "rgba(3, 19, 32, 0.1)",
                color: "#0a6416ff",
                px: 1,
                borderRadius: 2,
                fontSize: "0.75rem",
                fontWeight: 500,
              }}
            >
              ▲ 13.6%
            </Box>
          </Box>
          <Box sx={{ height: 70, mt: 1 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#1976d2"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </CardContent>
      </Card>

      {/* Weather Card */}
      <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
        <CardContent
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {weather?.is_day ?(
                <WbSunnyIcon sx={{ fontSize: 50, color: "gold" }} />
            ):(
                <DarkModeIcon sx={{ fontSize: 50, color: "#0a0a0aff" }} />
            )}
            
            
            <Box>
              <Typography variant="subtitle1" fontWeight="bold">
                Current Weather near you
              </Typography>
              <Typography variant="body2" color="warning.main">
                Wind Direction: {weather?.winddirection}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Wind Speed : {weather?.windspeed}
              </Typography>
            </Box>
          </Box>

          <Box textAlign="right">    
            <Typography variant="caption" color="text.secondary">
              {weather?.temperature}°C
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
