import { Group, Send } from "@mui/icons-material";
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Divider,
  IconButton,
  InputAdornment,
  styled,
  TextField,
} from "@mui/material";
import axios from "axios";
import { FC, useState } from "react";
import AvatarUI from "../../../components/ui/AvatarUI";
import { axiosConfig } from "../../../utils/constants";
import { makeDateReadable } from "../../../utils/helper";
import { Discussion } from "../interfaces/classroom-detail";

const CssTextField = styled(TextField)({
  "& label.Mui-focused": {
    color: "#005387",
  },
  "& .MuiInput-underline:after": {
    borderBottomColor: "#005387",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "#005387",
    },
    "&:hover fieldset": {
      borderColor: "#005387",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#005387",
    },
  },
});

interface Props {
  discussion?: Discussion;
  classroomId?: number | string;
  callback?: any;
}

const ClassPost: FC<Props> = ({ discussion, classroomId, callback }) => {
  const [commentMessage, setCommentMessage] = useState("");
  const commentOnPost = () => {
    axios
      .post(
        `/lms/classroom/discussion/${discussion!.id}/reply/`,
        {
          classroom: classroomId,
          message: commentMessage,
        },
        axiosConfig
      )
      .then((_) => {
        callback();
        setCommentMessage("");
      });
  };

  return (
    <Card elevation={3} sx={{ marginBottom: "1rem" }}>
      <CardHeader
        // avatar={<Avatar alt="profile" src="/lms/assets/aashma.png" />}
        avatar={<AvatarUI fullName={discussion?.user?.full_name} />}
        title={discussion?.user?.full_name}
        subheader={makeDateReadable(discussion?.created_at)}
      />
      <CardContent>
        <div dangerouslySetInnerHTML={{ __html: discussion?.message || "" }} />
        <Divider style={{ margin: "10px auto" }} />
        {/* <span style={{ fontWeight: "bold" }}>
    <Group /> 1 comment
  </span> */}
        {/* <Button
        style={{ color: "#000", textTransform: "lowercase" }}
        startIcon={<Group />}
      > */}
        {discussion?.replies && discussion.replies.length > 0 && (
          <>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <Group />{" "}
              <span>
                &nbsp; {discussion?.replies?.length} comment
                {discussion?.replies && discussion.replies.length > 1 && "s"}
              </span>
            </Box>
            {discussion.replies.map((e, idx) => (
              <CardHeader
                key={idx}
                avatar={<AvatarUI fullName={e?.user?.user?.full_name} />}
                title={
                  <span>
                    {e?.user?.user?.full_name}{" "}
                    <span style={{ color: "grey", marginLeft: "10px" }}>
                      {makeDateReadable(discussion?.created_at)}
                    </span>
                  </span>
                }
                subheader={e.message}
              />
            ))}
          </>
        )}
        <CssTextField
          style={{ width: "100%" }}
          label="Write a comment..."
          value={commentMessage}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              commentOnPost();
            }
          }}
          onChange={(event) => setCommentMessage(event.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={commentOnPost}>
                  <Send />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </CardContent>
    </Card>
  );
};

export default ClassPost;
