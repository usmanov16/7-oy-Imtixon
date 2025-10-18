import { createSlice } from "@reduxjs/toolkit";

const loadFromLocalStorage = () => {
  try {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveToLocalStorage = (todos) => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    list: loadFromLocalStorage(),
  },
  reducers: {
    addTodo: (state, action) => {
      state.list.push({
        id: Date.now(),
        text: action.payload,
      });
      saveToLocalStorage(state.list);
    },
    removeTodo: (state, action) => {
      state.list = state.list.filter((t) => t.id !== action.payload);
      saveToLocalStorage(state.list);
    },
    editTodo: (state, action) => {
        
    }
  },
});
    добавь сюда  edit  где можно было изменить text с promt

export const { addTodo, removeTodo } = todoSlice.actions;
export default todoSlice.reducer;
