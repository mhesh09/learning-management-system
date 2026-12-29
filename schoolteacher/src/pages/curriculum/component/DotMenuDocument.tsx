import React, { useState } from 'react';
import {
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Dialog,
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PrintIcon from '@mui/icons-material/Print';
import FeedbackIcon from '@mui/icons-material/Feedback';
import BookmarkAddIcon from "@mui/icons-material/BookmarkAdd";

interface ActionMenuProps {
  /** Called when "View" is clicked */
  onView?: () => void;
  /** Called when "Print" is clicked */
  printComponent?: React.ReactNode;
  /** Called when "Feedback" is clicked */
  feedbackComponent?: React.ReactNode;
  // BookMark Function
  onBookmark?:() => void;
}

const ActionMenu: React.FC<ActionMenuProps> = ({
  onView,
  printComponent,
  feedbackComponent,
  onBookmark,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [showPrintView, setShowPrintView] = useState(false);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleView = () => {
    onView?.();
    handleClose();
  };

  const handleBookMark = () => {
    onBookmark?.();
    handleClose();
  }

  return (
    <>
      <IconButton
        aria-label="more actions"
        aria-controls={open ? 'action-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
      >
        <MoreVertIcon />
      </IconButton>
      <Menu
        id="action-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'action-button',
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        
      >
        {onView && (
          <MenuItem onClick={handleView} sx={{paddingX:'10px',paddingY:'3px'}}>
          <ListItemIcon>
            <VisibilityIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>View</ListItemText>
        </MenuItem>
        )}
        
          {printComponent}
          {feedbackComponent}
          
          {onBookmark && (
            <MenuItem onClick={handleBookMark} sx={{paddingX:'10px',paddingY:'3px'}}>
            <ListItemIcon>
              <BookmarkAddIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Bookmark</ListItemText>
          </MenuItem>
          )}
      </Menu>
    
    </>
  );
};

export default ActionMenu;