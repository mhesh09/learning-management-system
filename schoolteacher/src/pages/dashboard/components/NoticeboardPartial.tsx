import * as React from "react";
import { Button, Modal, Box } from "@mui/material";
import Typography from "@mui/material/Typography";
import { Notices } from "../interfaces/main";
import CloseIcon from "@mui/icons-material/Close";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  border: "1px solid grey",
  borderRadius: "8px",
  boxShadow: 24,
  p: 4,
};

const NoticeboardPartial: React.FC<Notices> = ({ title, created_at }) => {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const dateString = created_at;
  const dateFormat = new Date(dateString || "");
  const options: any = {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  };
  const formattedDate = dateFormat.toLocaleDateString("en-US", options);

  return (
    <div>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          flex: "1 0 auto",
          flexWrap: "wrap",
          mb: "0.3rem",
          mt: "0.6rem",
        }}
      >
        <Box className="first">
          <Box className="top">
            <Typography
              sx={{
                fontSize: "0.9375rem",
                fontWeight: "400",
                color: "#005387",
              }}
            >
              {title}
            </Typography>
          </Box>
          <Box
            className="bottom"
            sx={{
              fontSize: "0.7rem",
              fontWeight: "400",
              color: "#8B8B8B",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>Created at {formattedDate}</span>
            <Modal
              open={open}
              onClose={handleClose}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={style}>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography
                    id="modal-modal-title"
                    variant="h6"
                    component="h2"
                    style={{ color: "#005387" }}
                  >
                    {title}
                  </Typography>
                  <Button
                    style={{
                      color: "#8b8b8b",
                      padding: "0",
                      minWidth: "unset",
                    }}
                    sx={{
                      "&:hover": {
                        backgroundColor: "#fff",
                        color: "#005387!important",
                      },
                    }}
                    onClick={handleClose}
                  >
                    <CloseIcon />
                  </Button>
                </Box>
                <Box style={{ marginTop: "16px" }}>
                  <Typography style={{ fontSize: "14px", color: "#8b8b8b" }}>
                    {formattedDate}
                  </Typography>
                </Box>
                <Box>
                  <Typography
                    id="modal-modal-description"
                    sx={{ mt: 1, color: "#8b8b8b" }}
                  >
                    Duis mollis, est non commodo luctus, nisi erat porttitor
                    ligula. Duis mollis, est non commodo luctus, nisi erat
                    porttitor ligula.
                  </Typography>
                </Box>
              </Box>
            </Modal>
          </Box>
        </Box>
        <Box
          className="second"
          sx={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "flex-end",
          }}
        >
          <Button
            variant="outlined"
            sx={{
              fontSize: "0.625",
              fonrWeight: "400",
              color: "#8B8B8B",
              border: "1px solid #D7D5D5",
              backgroundColor: "#C4C4C400",
              "&:hover": {
                color: "#fff",
              },
            }}
            onClick={handleOpen}
          >
            More info
          </Button>
        </Box>
      </Box>
      <hr
        style={{
          width: "99%",
          border: "0.01rem solid #C2C2C2",
          backgroundColor: "#C2C2C2",
        }}
      />
    </div>
  );
};

export default NoticeboardPartial;
