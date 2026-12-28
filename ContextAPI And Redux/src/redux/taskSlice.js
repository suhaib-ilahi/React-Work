import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: JSON.parse(localStorage.getItem('taskList')) || [], 
  },
  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload);
      localStorage.setItem(
        "taskList",
        JSON.stringify(state.tasks)
      );
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find((item) => item.id === action.payload);
      if (task) {
        task.completed = !task.completed;
         localStorage.setItem(
        "taskList",
        JSON.stringify(state.tasks)
      );
      }
    },
    removeTask: (state, action) => {
      state.tasks = state.tasks.filter((item) => item.id !== action.payload);
      localStorage.setItem(
        "taskList",
        JSON.stringify(state.tasks)
      );
    },
  },
});

export const { addTask, removeTask, toggleTask } = taskSlice.actions;

export default taskSlice.reducer;
