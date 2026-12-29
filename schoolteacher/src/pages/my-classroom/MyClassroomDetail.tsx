import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Typography,
} from "@mui/material";
import { MoreVert } from "@mui/icons-material";
import ClassPost from "./components/ClassPost";
import useAxios from "../../hooks/useAxios";
import { useParams } from "react-router-dom";
import AsyncLoader from "../../components/AsyncLoading";
import { ClassroomDetail } from "./interfaces/classroom-detail";
import WYSIWYG from "../../components/WYSIWYG";
import axios from "axios";
import { axiosConfig } from "../../utils/constants";

const MyClassroomDetail = () => {
  const { id } = useParams();
  const { loading, data } = useAxios<ClassroomDetail>(
    `/lms/classroom/${id}/`,
    "get"
  );

  const [statefulData, setStatefulData] = useState(data);

  useEffect(() => {
    setStatefulData(data);
  }, [data]);

  async function refetch() {
    const res = (await axios.get(`/lms/classroom/${id}/`, axiosConfig)).data;
    setStatefulData(res);
  }

  if (loading) return <AsyncLoader />;
  return (
    <>
      <Card style={{ backgroundColor: "#005387", marginBottom: "1rem" }}>
        <CardHeader
          action={
            <IconButton aria-label="settings" style={{ color: "#fff" }}>
              <MoreVert />
            </IconButton>
          }
        />
        <CardContent
          style={{ display: "flex", justifyContent: "space-between" }}
        >
          <div>
            <Typography variant="h3" component="div" style={{ color: "#fff" }}>
              {data?.name}
            </Typography>
            <Typography
              variant="h5"
              component="div"
              style={{ color: "#fff", fontSize: "18px" }}
            >
              {data?.classroom_code}
            </Typography>
          </div>
          <img src="/lms/assets/class.png" alt="class icon" />
        </CardContent>
      </Card>
      <WYSIWYG callback={refetch} />
      {statefulData?.discussion?.map((e, idx) => {
        return (
          <ClassPost
            callback={refetch}
            classroomId={statefulData.id}
            discussion={e}
            key={idx}
          />
        );
      })}
    </>
  );
};

export default MyClassroomDetail;
