import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Profile, ProfileInput, UpdateProfileInput } from "../types";
import { profileApi, handleDatabaseError } from "../utils";

interface ProfileState {
  profiles: Profile[];
  currentProfile: Profile | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProfileState = {
  profiles: [],
  currentProfile: null,
  loading: false,
  error: null,
};

export const createProfile = createAsyncThunk(
  "profile/create",
  async (input: ProfileInput, { rejectWithValue }) => {
    try {
      return await profileApi.create(input);
    } catch (error) {
      return rejectWithValue(handleDatabaseError(error));
    }
  }
);

export const fetchProfileById = createAsyncThunk(
  "profile/fetchById",
  async (id: number, { rejectWithValue }) => {
    try {
      return await profileApi.getById(id);
    } catch (error) {
      return rejectWithValue(handleDatabaseError(error));
    }
  }
);

export const fetchProfileByUserId = createAsyncThunk(
  "profile/fetchByUserId",
  async (userId: number, { rejectWithValue }) => {
    try {
      return await profileApi.getByUserId(userId);
    } catch (error) {
      return rejectWithValue(handleDatabaseError(error));
    }
  }
);

export const updateProfile = createAsyncThunk(
  "profile/update",
  async (
    { id, input }: { id: number; input: UpdateProfileInput },
    { rejectWithValue }
  ) => {
    try {
      return await profileApi.update(id, input);
    } catch (error) {
      return rejectWithValue(handleDatabaseError(error));
    }
  }
);

export const deleteProfile = createAsyncThunk(
  "profile/delete",
  async (id: number, { rejectWithValue }) => {
    try {
      await profileApi.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(handleDatabaseError(error));
    }
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentProfile: (state) => {
      state.currentProfile = null;
    },
    setCurrentProfile: (state, action: PayloadAction<Profile>) => {
      state.currentProfile = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profiles.push(action.payload);
        state.currentProfile = action.payload;
      })
      .addCase(createProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchProfileById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfileById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProfile = action.payload;
      })
      .addCase(fetchProfileById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchProfileByUserId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfileByUserId.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProfile = action.payload;
      })
      .addCase(fetchProfileByUserId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.profiles.findIndex(
          (profile) => profile.id === action.payload.id
        );
        if (index !== -1) {
          state.profiles[index] = action.payload;
        }
        if (state.currentProfile?.id === action.payload.id) {
          state.currentProfile = action.payload;
        }
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profiles = state.profiles.filter(
          (profile) => profile.id !== action.payload
        );
        if (state.currentProfile?.id === action.payload) {
          state.currentProfile = null;
        }
      })
      .addCase(deleteProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, clearCurrentProfile, setCurrentProfile } =
  profileSlice.actions;

export default profileSlice.reducer;
