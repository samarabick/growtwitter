import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  newAccount,
  type CreateNewAccount,
  type LoginProps,
} from "../user/userService";
import { login as loginService } from "../user/userService";
import { getUser, getUserProfile } from "./userSlice";

import { getProfile as getProfileService } from "./../profile/profileService";
import type { GetProfileProps } from "../profile/profileService";
import axios from "axios";
import { followProfileThunk } from "../profile/profileThunks";

export const loadLogin = createAsyncThunk(
  "login/loadLogin",
  async ({ username, password }: LoginProps, { dispatch, rejectWithValue }) => {
    try {
      const user = await loginService({
        username: username,
        password: password,
      });
      dispatch(
        getUser({
          username: user.authUser.username,
          id: user.authUser.id,
          token: user.authToken,
          image: user.authUser.imageUrl,
        }),
      );
      console.log("loadLogin", user);
      return user;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          return rejectWithValue("Usuário ou senha inválidos");
        }

        if (error.response?.status === 401) {
          return rejectWithValue("Usuário ou senha inválidos");
        }
      }
      return rejectWithValue(
        "Não foi possível realizar o login. Tente novamente.",
      );
    }
  },
);

export const loadProfileUserLoggedThunk = createAsyncThunk(
  "profileUserLogged/loadProfileUserLogged",
  async (
    { loggedUserToken, profileOwnerId }: GetProfileProps,
    { dispatch },
  ) => {
    const userLoggedProfile = await getProfileService({
      loggedUserToken: loggedUserToken,
      profileOwnerId: profileOwnerId,
    });
    dispatch(getUserProfile(userLoggedProfile));
  },
);

export const createNewAccount = createAsyncThunk(
  "createNewAccount",
  async (
    { name, username, password, imageUrl }: CreateNewAccount,
    { rejectWithValue, dispatch },
  ) => {
    try {
      await newAccount({
        name: name,
        username: username,
        password: password,
        imageUrl: imageUrl,
      });
      const login = await dispatch(
        loadLogin({ username: username, password: password }),
      ).unwrap();

      const authToken: string = login.authToken;
      const userLoggedId: string = login.authUser.Id;

      // Função para seguir meu perfil automaticamente quando a nova conta for criada
      await dispatch(
        followProfileThunk({
          loggedUserToken: authToken,
          userLoggedId: userLoggedId,
          profileOwnerId: "5323bed9-6289-41c3-9e28-f03213bbdeeb",
        }),
      );

      console.log("createNewAccount", login);
      return login;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          return rejectWithValue("Verifique os campos digitados");
        }

        if (error.response?.status === 409) {
          return rejectWithValue("Nome de usuário já está em uso");
        }
      }
      return rejectWithValue(
        "Não foi possível criar a conta. Tente novamente.",
      );
    }
  },
);
