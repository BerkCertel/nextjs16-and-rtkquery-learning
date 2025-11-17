import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { Pokemon } from "./types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { BaseApiUrl } from "./baseapi";

export interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

export const fetchPokemonByName = createAsyncThunk<Pokemon, string>(
  "pokemon/fetchByName",
  async (name, { rejectWithValue }) => {
    const response = await fetch(`${BaseApiUrl}/posts`);
    const data = await response.json();
    if (response.status < 200 || response.status >= 300) {
      return rejectWithValue(data);
    }
    return data;
  }
);

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchPokemonByName.pending, (state, action) => {});

    builder.addCase(fetchPokemonByName.fulfilled, (state, action) => {});

    builder.addCase(fetchPokemonByName.rejected, (state, action) => {});
  },
});
export const { increment, decrement, incrementByAmount } = counterSlice.actions;

export default counterSlice.reducer;
