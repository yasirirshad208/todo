import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import api from "../utils/api";

export interface TaskType {
  _id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  dueDate?: string;
  image?: string | null;
  createdBy?: string;
}

interface TaskState {
  tasks: TaskType[];
  loading: boolean;
  error: string | null;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
};

// Fetch tasks
export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const response = await api.get("/task");
  return response.data.tasks as TaskType[];
});

// Create task with optional image
export const createTask = createAsyncThunk(
  "tasks/createTask",
  async (taskData: { title: string; description: string; dueDate?: string; image?: File }) => {
    const formData = new FormData();
    formData.append("title", taskData.title);
    formData.append("description", taskData.description);
    if (taskData.dueDate) formData.append("dueDate", taskData.dueDate);
    if (taskData.image) formData.append("image", taskData.image);

    const response = await api.post("/task/create", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data.task as TaskType;
  }
);

// Update task
export const updateTask = createAsyncThunk(
  "tasks/updateTask",
  async (taskData: { id: string; title?: string; description?: string; status?: string; dueDate?: string; image?: File }) => {
    const formData = new FormData();
    if (taskData.title) formData.append("title", taskData.title);
    if (taskData.description) formData.append("description", taskData.description);
    if (taskData.status) formData.append("status", taskData.status);
    if (taskData.dueDate) formData.append("dueDate", taskData.dueDate);
    if (taskData.image) formData.append("image", taskData.image);

    const response = await api.put(`/task/${taskData.id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data.task as TaskType;
  }
);

// Delete task
export const deleteTask = createAsyncThunk("tasks/deleteTask", async (id: string) => {
  await api.delete(`/task/${id}`);
  return id;
});

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchTasks.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchTasks.fulfilled, (state, action: PayloadAction<TaskType[]>) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch tasks";
      })
      // create
      .addCase(createTask.pending, (state) => { state.loading = true; })
      .addCase(createTask.fulfilled, (state, action: PayloadAction<TaskType>) => {
        state.loading = false;
        state.tasks.push(action.payload);
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to create task";
      })
      // update
      .addCase(updateTask.pending, (state) => { state.loading = true; })
      .addCase(updateTask.fulfilled, (state, action: PayloadAction<TaskType>) => {
        state.loading = false;
        const index = state.tasks.findIndex((t) => t._id === action.payload._id);
        if (index !== -1) state.tasks[index] = action.payload;
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to update task";
      })
      // delete
      .addCase(deleteTask.pending, (state) => { state.loading = true; })
      .addCase(deleteTask.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.tasks = state.tasks.filter((t) => t._id !== action.payload);
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to delete task";
      });
  },
});

export default taskSlice.reducer;
