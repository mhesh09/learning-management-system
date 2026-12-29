import React, { useState } from 'react';
import {
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  Rating,
  TextField,
  Button,
  Box,
  Snackbar,
  Alert,
  Stack,
  IconButton,
  useTheme,
  Typography,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import FeedbackIcon from '@mui/icons-material/Feedback';
import CloseIcon from '@mui/icons-material/Close';
import { feedbackCreate } from '../utils/queries';

interface FeedbackData {
  rating: number | null;
  comment: string;
}

interface FeedBackProps{
  content_object_type:string,
  target_type:string,
  object_id:number,
}

const FeedbackWidget: React.FC <FeedBackProps> = ({
  content_object_type,
  target_type,
  object_id
}) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FeedbackData>({
    rating: null,
    comment: '',
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: 'success' as 'success' | 'error',
    message: '',
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    // Optional: reset form when closing
    // setFormData({ rating: null, comment: '' });
  };

  const handleRatingChange = (_: React.SyntheticEvent, newValue: number | null) => {
    setFormData((prev) => ({ ...prev, rating: newValue }));
  };

  const handleCommentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, comment: e.target.value }));
  };

  const validate = (): boolean => {
    if (formData.rating === null || formData.rating === 0) {
      setSnackbar({ open: true, severity: 'error', message: 'Please select a rating.' });
      return false;
    }
    if (formData.comment.trim().length < 5) {
      setSnackbar({ open: true, severity: 'error', message: 'Comment must be at least 5 characters.' });
      return false;
    }
    if (formData.comment.length > 500) {
      setSnackbar({ open: true, severity: 'error', message: 'Comment cannot exceed 500 characters.' });
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      // Simulate API call
      feedbackCreate({
      "content_object_type": content_object_type,
      "target_type":target_type,
      "object_id": object_id,
      "rating": formData.rating,
      "comment": formData.comment,
      })
      await new Promise((resolve) => setTimeout(resolve, 800));
      console.log('Feedback submitted:', {
        rating: formData.rating,
        comment: formData.comment,
      });
      setSnackbar({ open: true, severity: 'success', message: 'Thank you for your feedback!' });
      // Reset and close modal on success
      setFormData({ rating: null, comment: '' });
      handleClose();
    } catch (error) {
      setSnackbar({ open: true, severity: 'error', message: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button (bottom-right) */}
      {/* <Fab
        color="primary"
        aria-label="feedback"
        onClick={handleOpen}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1000,
        }}
      >
        <FeedbackIcon />
      </Fab> */}

    <MenuItem  onClick={handleOpen} sx={{paddingX:'10px',paddingY:'3px'}}>
      <ListItemIcon>
        <FeedbackIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText>Feedback</ListItemText>
    </MenuItem>

      {/* Modal positioned at bottom-right */}
      <Dialog
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: {
            position: 'fixed',
            bottom: 80,      // above the FAB
            right: 24,
            m: 0,
            width: 'calc(100% - 48px)',
            maxWidth: 400,
            borderRadius: 3,
            boxShadow: theme.shadows[10],
            // Animation: slide from bottom
            '@keyframes slideUp': {
              from: { opacity: 0, transform: 'translateY(100px)' },
              to: { opacity: 1, transform: 'translateY(0)' },
            },
            animation: 'slideUp 0.2s ease-out',
          },
        }}
        BackdropProps={{
          sx: { backgroundColor: 'rgba(0,0,0,0.1)' }, // subtle backdrop
        }}
      >
        <DialogTitle sx={{ pb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Share Your Experience
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ pt: 2 }}>
          <Stack spacing={2.5}>
            <Box>
              <Typography component="legend" fontWeight={500} gutterBottom>
                Your Rating *
              </Typography>
              <Rating
                value={formData.rating}
                onChange={handleRatingChange}
                size="large"
                sx={{ '& .MuiRating-iconFilled': { color: '#ffb400' } }}
              />
            </Box>
            <TextField
              label="Your Comment *"
              multiline
              rows={3}
              variant='outlined'
              value={formData.comment}
              onChange={handleCommentChange}
              fullWidth
              helperText={`${formData.comment.length}/500 characters`}
              inputProps={{ maxLength: 500 }}
              sx={{
                // 1. Color of the label when focused
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#07314b',
                },
                // 2. Color of the border when focused
                '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#07314b',
                },
              }}
            />
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={loading}
              sx={{ textTransform: 'none', fontWeight: 'bold', borderRadius: 2 }}
            >
              {loading ? 'Submitting...' : 'Submit Feedback'}
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default FeedbackWidget;