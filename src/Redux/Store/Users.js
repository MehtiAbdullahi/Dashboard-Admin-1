import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { supabase } from "../../lib/supabase";

export const getUser = createAsyncThunk(
  "get/getUser",
  async (_, { rejectWithValue }) => {
    const { data: profilesData, error: profilesError } = await supabase
      .from("profiles")
      .select("*");

    if (profilesError) {
      return rejectWithValue(profilesError.message);
    }

    const usersWithUrlImg = profilesData.map((u) => {
      if (!u.profile_img) {
        return {
          ...u,
          profile_img: null,
        };
      }

      const { data } = supabase.storage
        .from("users-image")
        .getPublicUrl(u.profile_img);

      return {
        ...u,
        profile_img: data.publicUrl,
      };
    });

    return usersWithUrlImg;
  },
);

export const updateUser = createAsyncThunk(
  "update/updateUser",
  async ({ id, role }, { rejectWithValue }) => {
    const { data, error } = await supabase
      .from("profiles")
      .update({ role })
      .eq("id", id)
      .select()
      .single();

    console.log(role);

    if (error) {
      return rejectWithValue(error.message);
    }

    return data;
  },
);

export const updateUserInfo = createAsyncThunk(
  "update/updateUserInfo",
  async ({ id, newInfo }, { rejectWithValue }) => {
    const { data, error } = await supabase
      .from("profiles")
      .update(newInfo)
      .eq("id", id)
      .select()
      .single();

    console.log(newInfo);

    if (error) {
      return rejectWithValue(error.message);
    }

    return data;
  },
);

const initialState = {
  users: [],
  loading: true,
  error: null,
};
const usersReducer = createSlice({
  name: "users",
  initialState,
  reducers: {
    updateUserFavorites: (state, action) => {
      const { userId, favorites } = action.payload;

      const user = state.users.find((u) => u.id === userId);

      if (user) {
        user.favorite_products = favorites;
      }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;

        const updatedUser = action.payload;

        const index = state.users.findIndex(
          (user) => user.id === updatedUser.id,
        );

        if (index !== -1) {
          state.users[index] = {
            ...state.users[index],
            role: updatedUser.role,
          };
        }
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateUserInfo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserInfo.fulfilled, (state, action) => {
        state.loading = false;

        const newDatas = action.payload;

        const index = state.users.findIndex((user) => user.id === newDatas.id);

        if (index !== -1) {
          state.users[index] = {
            ...state.users[index],
            ...newDatas,
          };
        }
      })
      .addCase(updateUserInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default usersReducer.reducer;
export const { updateUserFavorites } = usersReducer.actions;
