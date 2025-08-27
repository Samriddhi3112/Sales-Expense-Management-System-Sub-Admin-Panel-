import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { isLoggedIn } from "../../utils";
import axios from "axios";
// import { credAndUrl } from "../../config/config";

const API_URL = "http://15.206.16.230:4600/api/v1/sub-admin/";

export const fetchDetails = createAsyncThunk(
  "dashboard/fetchDetails",
  async (timeFrame, { rejectWithValue }) => {
    try {
      const token = isLoggedIn("AdminData");
      const response = await axios.get(
        `${API_URL}/dashboard`,
        {
          headers: { Authorization: token },
          params: { timeFrame },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


const dashboard = createSlice({
  name: "dashboard",
  initialState: {
    dashboard:[],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboard = action.payload;
      })
      .addCase(fetchDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  },
});

export default dashboard.reducer;