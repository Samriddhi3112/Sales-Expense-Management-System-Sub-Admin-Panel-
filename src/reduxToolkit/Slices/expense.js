import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { isLoggedIn } from "../../utils";
import axios from "axios";

const API_URL = "http://15.206.16.230:4600/api/v1/sub-admin/expense/";

export const fetchExpenses = createAsyncThunk(
  "expense/fetchexpense",
  async ({page = 1, searchQuery = "" }, { rejectWithValue }) => {
    try {
      const token = isLoggedIn("AdminData");
      const response = await axios.get(`${API_URL}expense-list`, {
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


export const updateStatus = createAsyncThunk(
  "expense/editexpense",
  async (payload, { rejectWithValue }) => {
    try {
      const token = isLoggedIn("AdminData");
      const response = await axios.patch(
        `${API_URL}update-invoice-status`,
        payload,
        {
          headers: { Authorization: token },
        }
      );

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

export const raiseConcern = createAsyncThunk(
  "expense/raiseconcern",
  async (payload, { rejectWithValue }) => {
    try {
      const token = isLoggedIn("AdminData");
      const response = await axios.post(`${API_URL}raise-concern`, payload, {
        headers: { Authorization: token },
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

const expensesSlice = createSlice({
  name: "expense",
  initialState: {
    expenseData: [],
    raiseConcern: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchExpenses.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchExpenses.fulfilled, (state, action) => {
        state.loading = false;
        state.expenseData = action.payload;
      })
      .addCase(fetchExpenses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Handle the editDepartment action
      .addCase(updateStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateStatus.fulfilled, (state, action) => {
        state.loading = false;
        if (Array.isArray(state.expenseData)) {
          const index = state.expenseData.findIndex(
            (expenses) => expenses._id === action.payload._id
          );
          if (index !== -1) {
            state.expenseData[index] = action.payload;
          }
        } else {
          console.error("state.expenseData is not an array");
        }
        state.error = null;
      })
      .addCase(updateStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(raiseConcern.pending, (state) => {
        state.loading = true;
      })
      .addCase(raiseConcern.fulfilled, (state, action) => {
        state.loading = false;
        state.raiseConcern = action.payload;
      })
      .addCase(raiseConcern.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default expensesSlice.reducer;
