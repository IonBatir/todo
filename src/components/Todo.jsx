import React from "react";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";

class Todo extends React.Component {
  render() {
    const { onClick, onClickDelete, completed, text } = this.props;
    return (
      <ListItem
        disablePadding
        secondaryAction={
          <IconButton edge="end" onClick={onClickDelete} aria-label="Delete">
            <DeleteIcon />
          </IconButton>
        }
      >
        <ListItemButton role={undefined} dense>
          <Checkbox
            tabIndex={-1}
            onClick={onClick}
            checked={completed}
            color="primary"
            disableRipple
          />
          <ListItemText primary={text} />
        </ListItemButton>
      </ListItem>
    );
  }
}

export default Todo;
