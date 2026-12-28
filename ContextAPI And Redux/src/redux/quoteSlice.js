


import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchQuote = createAsyncThunk(
    "quotes/fetchQuote",
    async () => {
        const response = await fetch('https://dummyjson.com/quotes/random');

          if (!response.ok) {
      throw new Error("Failed to fetch quote");
    }

    const data = await response.json();

    return data;
    })


const quoteSlice = createSlice({
  name: "quotes",

  initialState: {
    quote: null,
    loading: false,
    error: null,
  },
  
  extraReducers: (builder) => {
    builder
      // Pending
      .addCase(fetchQuote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // Fulfilled
      .addCase(fetchQuote.fulfilled, (state, action) => {
        state.loading = false;
        state.quote = action.payload;
      })

      // Rejected
      .addCase(fetchQuote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default quoteSlice.reducer;


// {
//   _id: string
//   // The quotation text
//   content: string
//   // The full name of the author
//   author: string
//   // The `slug` of the quote author
//   authorSlug: string
//   // The length of quote (number of characters)
//   length: number
//   // An array of tag names for this quote
//   tags: string[]
// }
