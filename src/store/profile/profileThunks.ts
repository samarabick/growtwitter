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
    { loggedloggedUserToken, profileOwnerId }: GetProfileProps,
    { dispatch, rejectWithValue },
  ) => {
    try {
      const profile = await getProfileService({
        loggedloggedUserToken: loggedloggedUserToken,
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
  loggedloggedUserToken: string;
  profileOwnerId: string;
  userLoggedId: string;
}

export const followProfileThunk = createAsyncThunk(
  "profile/followProfile",
  async (
    {
      loggedloggedUserToken,
      profileOwnerId,
      userLoggedId,
    }: FollowUnfollowProps,
    { dispatch, rejectWithValue },
  ) => {
    try {
      const result = await followProfileService({
        loggedloggedUserToken: loggedloggedUserToken,
        profileOwnerId: profileOwnerId,
      });
      dispatch(
        loadProfileUserLoggedThunk({
          profileOwnerId: userLoggedId,
          loggedloggedUserToken: loggedloggedUserToken,
        }),
      );
      return result;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        dispatch(
          loadProfileThunk({
            profileOwnerId: profileOwnerId,
            loggedloggedUserToken: loggedloggedUserToken,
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
    {
      loggedloggedUserToken,
      profileOwnerId,
      userLoggedId,
    }: FollowUnfollowProps,
    { dispatch, rejectWithValue },
  ) => {
    try {
      const result = await unfollowProfileService({
        loggedloggedUserToken: loggedloggedUserToken,
        profileOwnerId: profileOwnerId,
      });
      dispatch(
        loadProfileUserLoggedThunk({
          profileOwnerId: userLoggedId,
          loggedloggedUserToken: loggedloggedUserToken,
        }),
      );
      return result;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        dispatch(
          loadProfileThunk({
            profileOwnerId: profileOwnerId,
            loggedloggedUserToken: loggedloggedUserToken,
          }),
        );
        return rejectWithValue(
          "Não foi possível deixar de seguir. Tente novamente.",
        );
      }
    }
  },
);
