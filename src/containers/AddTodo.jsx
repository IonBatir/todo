import React from "react";
import { connect } from "react-redux";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import Input from "@mui/material/Input";
import { addTodo } from "../redux/actions";

const mapDispatchToProps = dispatch => ({
  addNewTodo: text => dispatch(addTodo(text))
});

export class AddTodo extends React.Component {
  constructor(props) {
    super(props);
    this.state = { value: "" };
  }

  render() {
    const { addNewTodo } = this.props;
    const onSubmit = e => {
      e.preventDefault();
      if (!this.state.value.trim()) return;
      addNewTodo(this.state.value);
      this.setState({ value: "" });
    };
    const onChange = e => this.setState({ value: e.target.value });
    return (
      <form onSubmit={onSubmit}>
        <Input
          placeholder="New Task"
          value={this.state.value}
          onChange={onChange}
          inputProps={{
            "aria-label": "New Task"
          }}
        />
        <Fab id="fab" type="submit" color="primary" aria-label="Add">
          <AddIcon />
        </Fab>
      </form>
    );
  }
}

export default connect(null, mapDispatchToProps)(AddTodo);
