import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  LinearProgress,
  IconButton,
  MenuItem,
  Select,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import FilterListIcon from "@mui/icons-material/FilterList";

const videos = [
  {
    title: "Mathematics Foundation",
    class: "Class 1",
    videos: 24,
    duration: "4h 30m",
    progress: 45,
    status: "In Progress",
  },
  {
    title: "Science and Technology",
    class: "Class 1",
    videos: 18,
    duration: "3h 15m",
    progress: 12,
    status: "In Progress",
  },
  {
    title: "English Language",
    class: "Class 1",
    videos: 32,
    duration: "6h 10m",
    progress: 100,
    status: "Completed",
  },
];

const VideoCard = ({ item }: any) => {
  return (
    <Card
      sx={{
        borderRadius: 3,
        transition: "0.3s",
        cursor: "pointer",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: 6,
        },
      }}
    >
      {/* Thumbnail */}
      <Box
        sx={{
          position: "relative",
          height: 160,
          bgcolor: "grey.100",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Play Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.4)",
            opacity: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "0.3s",
            "&:hover": { opacity: 1 },
          }}
        >
          <IconButton
            sx={{
              bgcolor: "white",
              "&:hover": { bgcolor: "grey.200" },
            }}
          >
            <PlayArrowIcon sx={{ color: "teal" }} />
          </IconButton>
        </Box>

        {/* Progress Bar */}
        <LinearProgress
          variant="determinate"
          value={item.progress}
          color="primary"
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 6,
          }}
        />
      </Box>

      {/* Content */}
      <CardContent>
        <Box display="flex" justifyContent="space-between" mb={1}>
          <Chip label={item.class} size="small" color="primary" />
          {item.status && (
            <Typography
              variant="caption"
              color={item.status === "Completed" ? "green" : "primary"}
            >
              {item.status}
            </Typography>
          )}
        </Box>

        <Typography variant="h6" fontWeight={600} gutterBottom>
          {item.title}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {item.videos} Videos • {item.duration}
        </Typography>
      </CardContent>
    </Card>
  );
};

const VideoLibrary = () => {
  const [filter, setFilter] = React.useState("All");

  return (
    <Box p={{ xs: 2, md: 4 }} bgcolor="#f8fafc" minHeight="100vh">
      {/* Header */}
      <Box
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems="center"
        mb={4}
        gap={2}
      >
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Video Library
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Access all interactive video modules
          </Typography>
        </Box>

        {/* Filter */}
        <Box display="flex" alignItems="center" gap={1}>
          <FilterListIcon />
          <Select
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <MenuItem value="All">All Classes</MenuItem>
            <MenuItem value="Class 1">Class 1</MenuItem>
            <MenuItem value="Class 2">Class 2</MenuItem>
          </Select>
        </Box>
      </Box>

      {/* Grid */}
      <Grid container spacing={3}>
        {videos.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <VideoCard item={item} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default VideoLibrary;