import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { User, UserInput, UpdateUserInput } from "../types";
import { userApi, profileApi, handleDatabaseError } from "../utils";

interface AuthState {
  user: User | null;
  users: User[];
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  users: [],
  isAuthenticated: false,
  loading: false,
  error: null,
};

export const registerUser = createAsyncThunk(
  "auth/register",
  async (input: UserInput, { rejectWithValue }) => {
    try {
      const user = await userApi.create(input);

      await profileApi.create({
        user_id: user.id,
      });

      return user;
    } catch (error) {
      return rejectWithValue(handleDatabaseError(error));
    }
  },
);

export const login = createAsyncThunk(
  "auth/login",
  async (input: { email: string; password: string }, { rejectWithValue }) => {
    try {
      return await userApi.login(input);
    } catch (error) {
      return rejectWithValue(handleDatabaseError(error));
    }
  },
);

export const fetchAllUsers = createAsyncThunk(
  "auth/fetchAllUsers",
  async (_, { rejectWithValue }) => {
    try {
      return await userApi.getAll();
    } catch (error) {
      return rejectWithValue(handleDatabaseError(error));
    }
  },
);

export const fetchUserById = createAsyncThunk(
  "auth/fetchUserById",
  async (id: number, { rejectWithValue }) => {
    try {
      return await userApi.getById(id);
    } catch (error) {
      return rejectWithValue(handleDatabaseError(error));
    }
  },
);

export const createUser = createAsyncThunk(
  "auth/createUser",
  async (input: UserInput, { rejectWithValue }) => {
    try {
      const user = await userApi.create(input);

      await profileApi.create({
        user_id: user.id,
      });

      return user;
    } catch (error) {
      return rejectWithValue(handleDatabaseError(error));
    }
  },
);

export const updateUser = createAsyncThunk(
  "auth/updateUser",
  async (
    { id, input }: { id: number; input: UpdateUserInput },
    { rejectWithValue },
  ) => {
    try {
      return await userApi.update(id, input);
    } catch (error) {
      return rejectWithValue(handleDatabaseError(error));
    }
  },
);

export const deleteUser = createAsyncThunk(
  "auth/deleteUser",
  async (id: number, { rejectWithValue }) => {
    try {
      await userApi.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(handleDatabaseError(error));
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchAllUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchUserById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserById.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.push(action.payload);
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.users.findIndex(
          (user) => user.id === action.payload.id,
        );
        if (index !== -1) {
          state.users[index] = action.payload;
        }
        if (state.user?.id === action.payload.id) {
          state.user = action.payload;
        }
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter((user) => user.id !== action.payload);
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, logout, setUser } = authSlice.actions;

export default authSlice.reducer;
