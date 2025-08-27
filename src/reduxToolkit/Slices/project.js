import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { isLoggedIn } from "../../utils";
import axios from "axios";

const API_URL = "http://15.206.16.230:4600/api/v1/sub-admin//project/";

export const fetchProject = createAsyncThunk(
  "expense/fetchexpense",
  async ({page = 1, searchQuery = "" }, { rejectWithValue }) => {
    try {
      const token = isLoggedIn("AdminData");
      const response = await axios.get(`${API_URL}project-list`, {
        headers: { Authorization: token },
        params: { page, search: searchQuery },
      });
      if (
        response.data?.code === 401 &&
        response.data?.message?.includes("disabled")
      ) {
        localStorage.clear(); 
        window.location.href = "/"; 
        return rejectWithValue("Account disabled");
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const projectSlice = createSlice({
  name: "project",
  initialState: {
    projectData: [],
    loading: false,
    error: null,
  },
  reducers: { },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProject.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProject.fulfilled, (state, action) => {
        state.loading = false;
        state.projectData = action.payload;
      })
      .addCase(fetchProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
},
});


export default projectSlice.reducer;
