import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { isLoggedIn } from "../../utils";
import axios from "axios";
import { generateFCMToken } from "../../Firebase";

const API_URL = "http://15.206.16.230:4600/api/v1/sub-admin/";

const initialState = {
  notification:"",
  user: null,
  email: "",
  isAuthenticated: false,
  jwtToken: null,
  loading: false,
  error: null,
  statusCode: null,
};

export const setEmail = (state, action) => {
  state.email = action.payload;
};

// Handle error
const handleError = (error, rejectWithValue) => {
  if (error.response) {
    return rejectWithValue({
      error: error.response.data.message || "Something went wrong",
      statusCode: error.response.status,
    });
  } else if (error.request) {
    return rejectWithValue({
      error: "Network error. Please try again.",
      statusCode: null,
    });
  } else {
    return rejectWithValue({
      error: "An unexpected error occurred. Please try again.",
      statusCode: null,
    });
  }
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password, deviceToken }, { rejectWithValue }) => {
    try {
      const deviceToken = await generateFCMToken();
      const response = await axios.post(`${API_URL}login`, {
        email,
        password,
        deviceToken,
      });
      console.log("Received FCM Token:", deviceToken);
      console.log(response, "response of login");

      const userDetails = response.data;

      if (response.status === 200) {
        sessionStorage.setItem("userDetails", JSON.stringify(userDetails));
        return userDetails;
      } else {
        return rejectWithValue({
          error: "JWT Token not found in the response",
          statusCode: 500,
        });
      }
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

// Forgot Password API Call
export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (email, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}send-otp`, {
        email,
      });
      console.log("response of forgot", response);
      return response.data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

// Verify OTP API Call
export const verifyOTP = createAsyncThunk(
  "auth/verifyOTP",
  async ({ email, otp }, { rejectWithValue }) => {
    console.log("otp", otp);
    console.log("email", email);
    try {
      const response = await axios.post(`${API_URL}/verify-otp`, {
        email,
        otp,
      });
      return response.data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

// Password Reset API Call
export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ email, newPassword, confirmPassword }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/reset-password`, {
        email,
        newPassword,
        confirmPassword,
      });
      console.log("response of reset", response);
      return response.data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

// Logout API Call
export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/logout`);
      localStorage.removeItem("AdminData");
      return response.data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

export const fetchProfile = createAsyncThunk(
  "auth/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const token = isLoggedIn("AdminData");
      const response = await axios.get(`${API_URL}profile`, {
        headers: {
          Authorization: token,
        },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response ? error.response.data.message : "Error fetching profile"
      );
    }
  }
);

export const fetchNotification = createAsyncThunk(
  "auth/fetchNotification",
  async (_, { rejectWithValue }) => {
    try {
      const token = isLoggedIn("AdminData");
      const response = await axios.get(`${API_URL}notification-list`, {
        headers: {
          Authorization: token,
        },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response ? error.response.data.message : "Error fetching profile"
      );
    }
  }
)

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.jwtToken = null;
      state.loading = false;
      state.email = "";
      state.error = null;
      state.statusCode = null;
    },
    setEmail,
    setAuth(state, action) {
      state.isAuthenticated = action.payload.isAuthenticated;
      state.jwtToken = action.payload.jwtToken;
    },
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.statusCode = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        console.log(action, "action");

        state.user = action.payload.data;
        state.jwtToken = action.payload.jwtToken;
        state.isAuthenticated = true;
        state.loading = false;
        state.statusCode = 200;
        window.localStorage.setItem(
          "AdminData",
          JSON.stringify(action.payload)
        );
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.error;
        state.statusCode = action.payload.statusCode;
      })

      // FORGOT PASSWORD
      .addCase(forgotPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.statusCode = 200;
        state.error = null;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.error;
        state.statusCode = action.payload.statusCode;
      })

      // VERIFY OTP
      .addCase(verifyOTP.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOTP.fulfilled, (state, action) => {
        state.loading = false;
        state.statusCode = 200;
        state.error = null;
      })
      .addCase(verifyOTP.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.error;
        state.statusCode = action.payload.statusCode;
      })

      // RESET PASSWORD
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.statusCode = 200;
        state.error = null;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.error;
        state.statusCode = action.payload.statusCode;
      })

      // LOGOUT
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.loading = false;
        state.statusCode = 200;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.error;
        state.statusCode = action.payload.statusCode;
      })
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchNotification.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotification.fulfilled, (state, action) => {
        state.notification = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchNotification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;