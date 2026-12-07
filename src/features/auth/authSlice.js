
import { createSlice } from "@reduxjs/toolkit";

import {
  registerClient,
  verifyEmail,
  loginClient,
} from "./authActions";

// Récupération de la session existante
const initialState = {
  userToken: localStorage.getItem("userToken") || null,
  refreshToken: localStorage.getItem("refreshToken") || null,
  user: JSON.parse(localStorage.getItem("user") || "null"),

  loading: false,
  error: null,
  success: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    logout: (state) => {
      state.userToken = null;
      state.refreshToken = null;
      state.user = null;
      state.loading = false;
      state.error = null;
      state.success = false;

      localStorage.removeItem("userToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
    },

    clearAuthError: (state) => {
      state.error = null;
    },

    resetAuthSuccess: (state) => {
      state.success = false;
    },
  },

  extraReducers: (builder) => {
    builder

      // INSCRIPTION
      .addCase(registerClient.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(registerClient.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.error = null;
      })

      .addCase(registerClient.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // VERIFICATION OTP
      .addCase(verifyEmail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(verifyEmail.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.error = null;

        state.userToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.user = action.payload.user;

        localStorage.setItem(
          "user",
          JSON.stringify(action.payload.user)
        );
      })

      .addCase(verifyEmail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // CONNEXION
      .addCase(loginClient.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loginClient.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.error = null;

        state.userToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.user = action.payload.user;

        localStorage.setItem(
          "user",
          JSON.stringify(action.payload.user)
        );
      })

      .addCase(loginClient.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  logout,
  clearAuthError,
  resetAuthSuccess,
} = authSlice.actions;

export default authSlice.reducer;
