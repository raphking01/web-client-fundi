import type { AsyncThunk } from "@reduxjs/toolkit";

export interface Category {
  id: string | number;
  name: string;
  slug?: string;
}

export interface CategoryFetchError {
  message?: string;
}

export const fetchCategories: AsyncThunk<
  Category[],
  void,
  { rejectValue: CategoryFetchError }
>;
