import React from "react";
import List from "@mui/material/List";
import Todo from "./Todo";

class TodoList extends React.Component {
  componentDidMount() {
    this.props.loadTodos && this.props.loadTodos();
  }

  render() {
    const { todos, toggleTodo, deleteTodo } = this.props;
    return (
      <List>
        {todos.map(todo => (
          <Todo
            key={todo.id}
            {...todo}
            onClick={() => toggleTodo(todo.id)}
            onClickDelete={() => deleteTodo(todo.id)}
          />
        ))}
      </List>
    );
  }
}

export default TodoList;
