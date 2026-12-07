
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

// ======================================
// INSCRIPTION CLIENT
// ======================================
export const registerClient = createAsyncThunk(
  "auth/registerClient",
  async (clientData, { rejectWithValue }) => {
    try {
      const response = await api.post("/auth/register/client", {
        email: clientData.email,
        name: clientData.name,
        password: clientData.password,
        phone: clientData.phone,
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: error.message || "Une erreur est survenue",
        }
      );
    }
  }
);

// ======================================
// VERIFICATION OTP EMAIL
// ======================================
export const verifyEmail = createAsyncThunk(
  "auth/verifyEmail",
  async ({ userId, otpCode }, { rejectWithValue }) => {
    try {
      const response = await api.post("/auth/verify-email", {
        userId,
        otpCode,
      });

      const { accessToken, refreshToken, user } =
        response.data.data;

      // Stockage des tokens après vérification réussie
      if (accessToken) {
        localStorage.setItem("userToken", accessToken);
      }

      if (refreshToken) {
        localStorage.setItem("refreshToken", refreshToken);
      }

      return {
        accessToken,
        refreshToken,
        user,
      };

    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: error.message || "La vérification OTP a échoué",
        }
      );
    }
  }
);

// ======================================
// CONNEXION CLIENT
// ======================================
export const loginClient = createAsyncThunk(
  "auth/loginClient",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await api.post("/auth/login", {
        email: credentials.email,
        password: credentials.password,
      });

      const { accessToken, refreshToken, user } =
        response.data.data;

      // Stockage des tokens
      if (accessToken) {
        localStorage.setItem("userToken", accessToken);
      }

      if (refreshToken) {
        localStorage.setItem("refreshToken", refreshToken);
      }

      return {
        accessToken,
        refreshToken,
        user,
      };

    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: error.message || "Échec de la connexion",
        }
      );
    }
  }
);
