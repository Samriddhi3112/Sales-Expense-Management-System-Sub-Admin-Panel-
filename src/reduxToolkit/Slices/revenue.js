import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { isLoggedIn } from "../../utils";
import axios from "axios";

const API_URL = "http://15.206.16.230:4600/api/v1/sub-admin/revenue/";

export const fetchRevenue = createAsyncThunk(
  "revenue/fetchRevenue",
  async ({page = 1, searchQuery = "" }, { rejectWithValue }) => {
    try {
      const token = isLoggedIn("AdminData");
      const response = await axios.get(`${API_URL}revenue-list`, {
        headers: { Authorization: token },
        params:{ page, search: searchQuery },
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

export const updateStatus = createAsyncThunk(
  "expense/editexpense",
  async (payload, { rejectWithValue }) => {
    try {
      const token = isLoggedIn("AdminData");
      const response = await axios.patch(`${API_URL}update-revenue-invoice-status`,
        payload,
        {
          headers: { Authorization: token },
        }
      );
      if (
        response.data?.code === 401 &&
        response.data?.message?.includes("disabled")
      ) {
        localStorage.clear(); // or remove specific token only
        window.location.href = "/"; // redirect to login
        return rejectWithValue("Account disabled");
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const editRevenue = createAsyncThunk(
  "revenue/editRevenue",
  async (payload, { rejectWithValue }) => {
    try {
      const token = isLoggedIn("AdminData");
      const response = await axios.patch(`${API_URL}update-revenue-invoice-status`,
        payload,
        {
          headers: { Authorization: token },
        }
      );
      if (
        response.data?.code === 401 &&
        response.data?.message?.includes("disabled")
      ) {
        localStorage.clear(); // or remove specific token only
        window.location.href = "/"; // redirect to login
        return rejectWithValue("Account disabled");
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteRevenue = createAsyncThunk(
  "revenue/deleteRevenue",
  async (id, { rejectWithValue }) => {
    try {
      const token = isLoggedIn("AdminData");
      const response = await axios.post(
        `${API_URL}delete-revenue-invoice`,
        { id: id },
        {
          headers: {
            Authorization: token,
          },
        }
      );
      if (
        response.data?.code === 401 &&
        response.data?.message?.includes("disabled")
      ) {
        localStorage.clear(); // or remove specific token only
        window.location.href = "/"; // redirect to login
        return rejectWithValue("Account disabled");
      }
      return response.data;
    } catch (error) {
      console.error("Error deleting revenueData:", error);
      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

const revenueSlice = createSlice({
  name: "revenue",
  initialState: {
    revenueData: [],
    loading: false,
    error: null,
  },
  reducers: { },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRevenue.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRevenue.fulfilled, (state, action) => {
        state.loading = false;
        state.revenueData = action.payload;
      })
      .addCase(fetchRevenue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

       .addCase(updateStatus.pending, (state) => {
              state.loading = true;
            })
            .addCase(updateStatus.fulfilled, (state, action) => {
              state.loading = false;
              if (Array.isArray(state.revenueData)) {
                const index = state.revenueData.findIndex(
                  (expenses) => expenses._id === action.payload._id
                );
                if (index !== -1) {
                  state.revenueData[index] = action.payload;
                }
              } else {
                console.error("state.revenueData is not an array");
              }
              state.error = null;
            })
            .addCase(updateStatus.rejected, (state, action) => {
              state.loading = false;
              state.error = action.payload;
            })

      // Handle the editDepartment action
      .addCase(editRevenue.pending, (state) => {
        state.loading = true;
      })
      .addCase(editRevenue.fulfilled, (state, action) => {
        state.loading = false;
        if (Array.isArray(state.revenueData)) {
          const index = state.revenueData.findIndex(
            (expenses) => expenses._id === action.payload._id
          );
          if (index !== -1) {
            state.revenueData[index] = action.payload;
          }
        } else {
          console.error("state.revenueData is not an array");
        }
        state.error = null;
      })
      .addCase(editRevenue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteRevenue.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteRevenue.fulfilled, (state, action) => {
        state.loading = false;
        if (Array.isArray(state.revenueData)) {
          state.revenueData = state.revenueData.filter(
            (expenses) => expenses._id !== action.payload._id
          );
        } else {
          console.error('state.revenueData is not an array');
        }
      })
      
      .addCase(deleteRevenue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
},
});

export default revenueSlice.reducer;
