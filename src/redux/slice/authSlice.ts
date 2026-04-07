import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface User {
  email: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

interface LoginPayload {
  email: string;
  password: string;
}

export const loginUser = createAsyncThunk<
  { user: User },
  LoginPayload,
  { rejectValue: string }
>("auth/loginUser", async (data, thunkAPI) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (data.email === "test@test.com" && data.password === "123456") {
      return { user: { email: data.email } };
    } else {
      return thunkAPI.rejectWithValue("Invalid credentials");
    }
  } catch {
    return thunkAPI.rejectWithValue("Something went wrong");
  }
});

export const signupUser = createAsyncThunk<
  { user: { email: string } },
  { email: string; password: string },
  { rejectValue: string }
>("auth/signupUser", async (data, thunkAPI) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (data.email && data.password.length >= 6) {
      return { user: { email: data.email } };
    } else {
      return thunkAPI.rejectWithValue("Invalid signup data");
    }
  } catch {
    return thunkAPI.rejectWithValue("Signup failed");
  }
});

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        loginUser.fulfilled,
        (state, action: PayloadAction<{ user: User }>) => {
          state.loading = false;
          state.user = action.payload.user;
        },
      )
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Error";
      });

    builder
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Error";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
