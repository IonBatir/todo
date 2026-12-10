import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { describe, it, expect } from "vitest";
import Todo from "./components/Todo";
import TodoList from "./components/TodoList";
import { AddTodo } from "./containers/AddTodo";
import rootReducer from "./redux/reducers/index";
import { ADD_TODO, TOGGLE_TODO, DELETE_TODO } from "./redux/consts/actions";

function mockItem(overrides) {
  return {
    id: 0,
    text: "New Todo",
    completed: false,
    ...overrides
  };
}

function createTestStore(preloadedState) {
  return configureStore({
    reducer: rootReducer,
    preloadedState
  });
}

describe("<Todo />", () => {
  it("renders the text", () => {
    const item = mockItem();
    render(<Todo {...item} />);
    expect(screen.getByText(item.text)).toBeInTheDocument();
  });

  it("renders unchecked checkbox when not completed", () => {
    const item = mockItem();
    render(<Todo {...item} />);
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });

  it("renders checked checkbox when completed", () => {
    const item = mockItem({ completed: true });
    render(<Todo {...item} />);
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("toggles checkbox on click when not completed", () => {
    const item = mockItem();
    const store = createTestStore({ todos: [item] });
    const { rerender } = render(
      <Todo
        onClick={() => store.dispatch({ type: TOGGLE_TODO, id: item.id })}
        {...store.getState().todos[0]}
      />
    );
    expect(screen.getByRole("checkbox")).not.toBeChecked();
    fireEvent.click(screen.getByRole("checkbox"));
    rerender(
      <Todo
        onClick={() => store.dispatch({ type: TOGGLE_TODO, id: item.id })}
        {...store.getState().todos[0]}
      />
    );
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("toggles checkbox on click when completed", () => {
    const item = mockItem({ completed: true });
    const store = createTestStore({ todos: [item] });
    const { rerender } = render(
      <Todo
        onClick={() => store.dispatch({ type: TOGGLE_TODO, id: item.id })}
        {...store.getState().todos[0]}
      />
    );
    expect(screen.getByRole("checkbox")).toBeChecked();
    fireEvent.click(screen.getByRole("checkbox"));
    rerender(
      <Todo
        onClick={() => store.dispatch({ type: TOGGLE_TODO, id: item.id })}
        {...store.getState().todos[0]}
      />
    );
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });
});

describe("<TodoList />", () => {
  it("renders the entire list of items", () => {
    const items = [
      mockItem({ id: 0, text: "Task 1" }),
      mockItem({ id: 1, text: "Task 2" }),
      mockItem({ id: 2, text: "Task 3" })
    ];
    render(<TodoList todos={items} />);
    expect(screen.getAllByRole("checkbox")).toHaveLength(items.length);
  });

  it("deletes the item onClickDelete", () => {
    const items = [
      mockItem({ id: 0, text: "Task 1" }),
      mockItem({ id: 1, text: "Task 2" }),
      mockItem({ id: 2, text: "Task 3" })
    ];
    const store = createTestStore({ todos: [...items] });
    const { rerender } = render(
      <TodoList
        deleteTodo={id => store.dispatch({ type: DELETE_TODO, id })}
        todos={store.getState().todos}
      />
    );
    expect(screen.getAllByRole("checkbox")).toHaveLength(items.length);
    fireEvent.click(screen.getAllByLabelText("Delete")[0]);
    rerender(
      <TodoList
        deleteTodo={id => store.dispatch({ type: DELETE_TODO, id })}
        todos={store.getState().todos}
      />
    );
    expect(screen.getAllByRole("checkbox")).toHaveLength(items.length - 1);
  });
});

describe("<AddTodo />", () => {
  it("should call addNewTodo if text is not empty", () => {
    const store = createTestStore({ todos: [] });
    const { container } = render(
      <AddTodo
        addNewTodo={text => store.dispatch({ type: ADD_TODO, id: 0, text })}
      />
    );
    const form = container.querySelector("form");
    fireEvent.submit(form);
    expect(store.getState().todos).toHaveLength(0);

    const input = screen.getByLabelText("New Task");
    fireEvent.change(input, { target: { value: "New Todo" } });
    fireEvent.submit(form);
    expect(store.getState().todos).toHaveLength(1);
  });
});
