import { createAsyncThunk } from "@reduxjs/toolkit";
import { type GetProfileProps } from "./profileService";
import { getProfile as getProfileService } from "./profileService";
import {
  followProfile as followProfileService,
  unfollowProfile as unfollowProfileService,
} from "./profileService";
import { getProfile as getProfileSlice } from "./profileSlice";
import { loadProfileUserLoggedThunk } from "../user/userThunks";
import axios from "axios";

export const loadProfileThunk = createAsyncThunk(
  "profile/loadProfile",
  async (
    { userLoggedToken, profileOwnerId }: GetProfileProps,
    { dispatch, rejectWithValue },
  ) => {
    try {
      const profile = await getProfileService({
        userLoggedToken: userLoggedToken,
        profileOwnerId: profileOwnerId,
      });
      dispatch(getProfileSlice(profile));
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue("Não foi possível carregar o perfil");
      }
    }
  },
);

interface FollowUnfollowProps {
  userLoggedToken: string;
  profileOwnerId: string;
  userLoggedId: string;
}

export const followProfileThunk = createAsyncThunk(
  "profile/followProfile",
  async (
    { userLoggedToken, profileOwnerId, userLoggedId }: FollowUnfollowProps,
    { dispatch, rejectWithValue },
  ) => {
    try {
      const result = await followProfileService({
        userLoggedToken: userLoggedToken,
        profileOwnerId: profileOwnerId,
      });
      dispatch(
        loadProfileUserLoggedThunk({
          profileOwnerId: userLoggedId,
          userLoggedToken: userLoggedToken,
        }),
      );
      return result;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        dispatch(
          loadProfileThunk({
            profileOwnerId: profileOwnerId,
            userLoggedToken: userLoggedToken,
          }),
        );
        return rejectWithValue("Não foi possível seguir. Tente novamente.");
      }
    }
  },
);

export const unfollowProfileThunk = createAsyncThunk(
  "profile/unfollowProfile",
  async (
    { userLoggedToken, profileOwnerId, userLoggedId }: FollowUnfollowProps,
    { dispatch, rejectWithValue },
  ) => {
    try {
      const result = await unfollowProfileService({
        userLoggedToken: userLoggedToken,
        profileOwnerId: profileOwnerId,
      });
      dispatch(
        loadProfileUserLoggedThunk({
          profileOwnerId: userLoggedId,
          userLoggedToken: userLoggedToken,
        }),
      );
      return result;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        dispatch(
          loadProfileThunk({
            profileOwnerId: profileOwnerId,
            userLoggedToken: userLoggedToken,
          }),
        );
        return rejectWithValue(
          "Não foi possível deixar de seguir. Tente novamente.",
        );
      }
    }
  },
);
