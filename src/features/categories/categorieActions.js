
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/categories");

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message:
            error.message ||
            "Une erreur est survenue lors de la récupération des catégories",
        }
      );
    }
  }
);
