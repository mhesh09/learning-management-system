import { Button, Card } from "@mui/material";
import axios from "axios";
import { FC, useState } from "react";
import ReactQuill from "react-quill";
import { axiosConfig } from "../utils/constants";
import SendIcon from "@mui/icons-material/Send";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import "react-quill/dist/quill.snow.css";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";

const WYSIWYG: FC<{ callback?: any }> = ({ callback }) => {
  const { id } = useParams();
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <>
      <Card sx={{ marginBottom: "1rem" }}>
        <ReactQuill
          theme="snow"
          value={value}
          onChange={setValue}
          placeholder="Start writing to post.."
        />
      </Card>
      <Button
        endIcon={loading ? <HourglassEmptyIcon /> : <SendIcon />}
        disabled={loading}
        variant="contained"
        sx={{
          backgroundColor: "#005387",
          marginBottom: "1rem",
          padding: "5px 30px",
        }}
        onClick={() => {
          setLoading(true);
          axios
            .post(
              `/lms/classroom/${id}/discussion_create/`,
              { message: value },
              axiosConfig
            )
            .then((_) => toast.success("Your content has been posted!"))
            .then((_) => {
              callback();
            })
            .finally(() => {
              setLoading(false);
              setValue("");
            });
        }}
      >
        Post
      </Button>
    </>
  );
};

export default WYSIWYG;
