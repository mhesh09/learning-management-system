import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  InputBase,
  Avatar,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Container,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Divider,
  Stack,
  Paper,
} from "@mui/material";

import {
  Search,
  Notifications,
  Settings,
  PhotoCamera,
} from "@mui/icons-material";

import { useEffect, useRef, useState } from "react";
import { getUsersInfo, userInfo } from "../../utils/queries";
import { textFieldStyle } from "../../utils/constants";

export default function ProfileEditPage() {
  const [user, setUser] = useState<UserInfo|null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [avatar, setAvatar] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarRemoved,setAvatarRemoved] = useState(false);

  const [errors, setErrors] = useState({
    phone:"",
    name:"",
    location:"",
  })

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    address: "",
  });

  const [originalForm, setOriginalForm] = useState(form);

  const handleAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAvatarFile(file);

    const reader = new FileReader();
    reader.onload = () => setAvatar(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setAvatar(null);
    setAvatarRemoved(true)
  };

  const handleSave = async () => {
  const formData = new FormData();
    const newErrors = {
    phone: "",
    name: "",
    location:"",
  };

  // Validate phone
  if (form.phone.length !== 10) {
    newErrors.phone = "Phone number must be exactly 10 digits";
  }

  if (!form.full_name.trim()) {
    newErrors.name = "Full name is required";
  }

  if (!form.address.trim()) {
    newErrors.location = "Address is required";
  }

  // If validation failed
  if (newErrors.phone || newErrors.name || newErrors.location) {
    setErrors(newErrors);
    return;
  }
  

  // Check changed text fields
  Object.keys(form).forEach((key) => {
    const typedKey = key as keyof typeof form;

    if (form[typedKey] !== originalForm[typedKey]) {
      formData.append(typedKey, form[typedKey]);
    }
  });

  // Add avatar only if new file selected
  if (avatarFile) {
    setAvatarRemoved(false);
    formData.append("image", avatarFile);
  }

  if(avatarRemoved){
    formData.append("remove_image", "true");
  }

  // If nothing changed → prevent API call
  if ([...formData.entries()].length === 0) {
    console.log("No changes detected");
    return;
  }

await userInfo(formData)

window.location.href = "/user/profile"

};

  useEffect(() => {
      const fetchData = async () => {
        const data = await getUsersInfo();
        setUser(data);

        setForm({
          full_name: data.full_name,
          phone: data.phone,
          address: data.address,
        });

        setOriginalForm({
          full_name: data.full_name,
          phone: data.phone,
          address: data.address,
        });

        setAvatar(data.image);

      };
  
      fetchData();
    }, []);

  return (
    <>
     
      {/* MAIN CONTENT */}
      <Box component="main" sx={{ mt: 4 }}>
        <Container maxWidth="md">
          {/* HEADER */}
          <Box mb={3}>
            <Typography variant="h4" fontWeight={700}>
              Edit Profile
            </Typography>
            <Typography color="text.secondary">
              Manage your public information and account settings.
            </Typography>
          </Box>

          {/* FORM CARD */}
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              {/* AVATAR */}
              <Box display="flex" gap={3} mb={3}>
                <Box position="relative">
                  <Avatar
                    src={avatar || ""}
                    sx={{ width: 90, height: 90 }}
                  />

                  <IconButton
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      right: 0,
                      bgcolor: "primary.main",
                      color: "#2607da",
                    }}
                    onClick={() => fileRef.current?.click()}
                  >
                    <PhotoCamera />
                  </IconButton>

                  <input
                    hidden
                    ref={fileRef}
                    type="file"
                    onChange={handleAvatar}
                  />
                </Box>

                <Box>
                  <Typography fontWeight={600}>
                    Profile Picture
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    PNG, JPG up to 2MB
                  </Typography>

                  {avatar && (
                  <Stack direction="row" spacing={1} mt={1}>
                  {/* <Button variant="contained">Change</Button> */}
                    <Button variant="outlined" onClick={handleRemoveAvatar}>Remove</Button>
                  </Stack>
                  )}
                  
                </Box>
              </Box>

              <Divider sx={{ mb: 3 }} />

            
                  {/* Redacted */}

            </CardContent>
          </Card>

          {/* EXTRA SETTINGS */}
          <Grid container spacing={2} mt={3}>
            <Grid item xs={12} md={6}>
              {/* <Paper sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={600}>
                  Password & Security
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Update password
                </Typography>
              </Paper> */}
            </Grid>

          </Grid>
        </Container>
      </Box>

      

    </>
  );
}