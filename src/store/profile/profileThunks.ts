import { createAsyncThunk } from "@reduxjs/toolkit";
import { type GetProfileProps } from "./profileService";
import { getProfile as getProfileService } from "./profileService";
import {
  followProfile as followProfileService,
  unfollowProfile as unfollowProfileService,
} from "./profileService";
import { getAllUsers as getAllUsersService } from "../profile/profileService";
import { getProfile as getProfileSlice } from "./profileSlice";
import { loadProfileUserLoggedThunk } from "../user/userThunks";
import axios from "axios";

export const loadProfileThunk = createAsyncThunk(
  "profile/loadProfile",
  async (
    { loggedUserToken, profileOwnerId }: GetProfileProps,
    { dispatch, rejectWithValue },
  ) => {
    try {
      const profile = await getProfileService({
        loggedUserToken: loggedUserToken,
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
  loggedUserToken: string;
  profileOwnerId: string;
  userLoggedId: string;
}

export const followProfileThunk = createAsyncThunk(
  "profile/followProfile",
  async (
    { loggedUserToken, profileOwnerId, userLoggedId }: FollowUnfollowProps,
    { dispatch, rejectWithValue },
  ) => {
    try {
      const result = await followProfileService({
        loggedUserToken: loggedUserToken,
        profileOwnerId: profileOwnerId,
      });
      dispatch(
        loadProfileUserLoggedThunk({
          profileOwnerId: userLoggedId,
          loggedUserToken: loggedUserToken,
        }),
      );
      return result;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        dispatch(
          loadProfileThunk({
            profileOwnerId: profileOwnerId,
            loggedUserToken: loggedUserToken,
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
    { loggedUserToken, profileOwnerId, userLoggedId }: FollowUnfollowProps,
    { dispatch, rejectWithValue },
  ) => {
    try {
      const result = await unfollowProfileService({
        loggedUserToken: loggedUserToken,
        profileOwnerId: profileOwnerId,
      });
      dispatch(
        loadProfileUserLoggedThunk({
          profileOwnerId: userLoggedId,
          loggedUserToken: loggedUserToken,
        }),
      );
      return result;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        dispatch(
          loadProfileThunk({
            profileOwnerId: profileOwnerId,
            loggedUserToken: loggedUserToken,
          }),
        );
        return rejectWithValue(
          "Não foi possível deixar de seguir. Tente novamente.",
        );
      }
    }
  },
);

export const getAllUsersThunk = createAsyncThunk(
  "getAllUsersThunk",
  async () => {
    try {
      const getAllUsers = await getAllUsersService();
      return getAllUsers;
    } catch (error) {
      console.log(error);
    }
  },
);
