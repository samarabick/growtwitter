import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  deleteTweet as deleteTweetService,
  createTweet as createTweetService,
  getFollowingFeed as getFollowingFeedService,
  getProfileFeed as getProfileFeedService,
  likeTweet as likeTweetService,
  unlikeTweet as unlikeTweetService,
  replyTweet as replyTweetService,
} from "./tweetService";
import toast from "react-hot-toast";
import { getHomeFeed as getHomeFeedSlice } from "./tweetSlice";
import { getProfileFeed as getProfileFeedSlice } from "./tweetSlice";
import axios from "axios";

interface fetchFollowingFeedThunkProps {
  loggedUserToken: string;
  silentRefresh?: boolean;
}

export const fetchFollowingFeedThunk = createAsyncThunk(
  "tweet/fetchTweetsFeed",
  async (
    { loggedUserToken }: fetchFollowingFeedThunkProps,
    { dispatch, rejectWithValue },
  ) => {
    try {
      const tweets = await getFollowingFeedService(loggedUserToken);

      dispatch(getHomeFeedSlice(tweets));
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue("Não foi possível buscar tweets");
      }
    }
  },
);

interface fetchProfileFeedThunkProps {
  loggedUserToken: string;
  profileOwnerId: string;
  silentRefresh?: boolean;
}

export const fetchProfileFeedThunk = createAsyncThunk(
  "tweet/fetchTweetsProfile",
  async (
    { loggedUserToken, profileOwnerId }: fetchProfileFeedThunkProps,
    { dispatch },
  ) => {
    const tweets = await getProfileFeedService({
      loggedUserToken: loggedUserToken,
      userId: profileOwnerId,
    });
    dispatch(getProfileFeedSlice(tweets));
  },
);

interface DeleteTweetThunkProps {
  tweetId: string;
  loggedUserToken: string;
  profileOwnerId: string;
  type: string;
}

export const deleteTweetThunk = createAsyncThunk(
  "tweet/deleteTweet",
  async (
    { tweetId, loggedUserToken, profileOwnerId, type }: DeleteTweetThunkProps,
    { dispatch },
  ) => {
    await deleteTweetService({
      tweetId,
      loggedUserToken,
    });

    if (type === "home") {
      dispatch(
        fetchFollowingFeedThunk({
          loggedUserToken: loggedUserToken,
          silentRefresh: true,
        }),
      );
    } else {
      dispatch(
        fetchProfileFeedThunk({
          profileOwnerId: profileOwnerId,
          loggedUserToken: loggedUserToken,
          silentRefresh: true,
        }),
      );
    }

    toast.success("Tweet excluído!");
  },
);

interface CreateTweetThunkProps {
  contentTweet: string;
  loggedUserToken: string;
  userId: string;
  type: string;
}

export const createTweetThunk = createAsyncThunk(
  "tweet/createTweet",
  async (
    { contentTweet, loggedUserToken, userId, type }: CreateTweetThunkProps,
    { dispatch },
  ) => {
    await createTweetService({
      contentTweet: contentTweet,
      loggedUserToken: loggedUserToken,
    });

    if (type === "/home") {
      dispatch(
        fetchFollowingFeedThunk({
          loggedUserToken: loggedUserToken,
          silentRefresh: true,
        }),
      );
    } else {
      dispatch(
        fetchProfileFeedThunk({
          profileOwnerId: userId,
          loggedUserToken: loggedUserToken,
          silentRefresh: true,
        }),
      );
    }
    toast.success("Tweet postado!");
  },
);

// RESPONDER TWEET
// type: serve para indicar qual feed re-renderizar na chamada da API,
// para atualizar quando houver um novo tweet, like, deslike
interface ReplyTweetThunkProps {
  content: string;
  tweetId: string;
  loggedUserToken: string;
  profileOwnerId: string;
  type?: string;
}

export const replyTweetThunk = createAsyncThunk(
  "tweet/replyTweet",
  async (
    {
      content,
      tweetId,
      loggedUserToken,
      profileOwnerId,
      type,
    }: ReplyTweetThunkProps,
    { dispatch },
  ) => {
    await replyTweetService({
      content: content,
      tweetId: tweetId,
      loggedUserToken: loggedUserToken,
    });
    if (type === "home") {
      dispatch(
        fetchFollowingFeedThunk({
          loggedUserToken: loggedUserToken,
          silentRefresh: true,
        }),
      );
    } else {
      dispatch(
        fetchProfileFeedThunk({
          profileOwnerId: profileOwnerId,
          loggedUserToken: loggedUserToken,
          silentRefresh: true,
        }),
      );
    }
    toast.success("Tweet postado!");
  },
);

interface LikeUnlikeTweetThunkProps {
  tweetId: string;
  loggedUserToken: string;
  profileOwnerId: string;
  silent?: boolean;
  type?: string;
}

// CURTIR - DESCURTIR

// type: serve para indicar qual feed re-renderizar na chamada da API,
// para atualizar quando houver um novo tweet, like, deslike

export const likeTweetThunk = createAsyncThunk(
  "tweets/like",
  async (
    {
      tweetId,
      loggedUserToken,
      type,
      profileOwnerId,
    }: LikeUnlikeTweetThunkProps,
    { dispatch },
  ) => {
    const result = await likeTweetService({
      tweetId: tweetId,
      loggedUserToken: loggedUserToken,
    });
    if (type === "home") {
      dispatch(
        fetchFollowingFeedThunk({
          loggedUserToken: loggedUserToken,
          silentRefresh: true,
        }),
      );
    } else {
      dispatch(
        fetchProfileFeedThunk({
          profileOwnerId: profileOwnerId,
          loggedUserToken: loggedUserToken,
          silentRefresh: true,
        }),
      );
    }
    return result;
  },
);

export const unlikeTweetThunk = createAsyncThunk(
  "tweets/unlike",
  async (
    {
      tweetId,
      loggedUserToken,
      profileOwnerId,
      type,
    }: LikeUnlikeTweetThunkProps,
    { dispatch },
  ) => {
    const result = await unlikeTweetService({
      tweetId: tweetId,
      loggedUserToken: loggedUserToken,
    });
    if (type === "home") {
      dispatch(
        fetchFollowingFeedThunk({
          loggedUserToken: loggedUserToken,
          silentRefresh: true,
        }),
      );
    } else {
      dispatch(
        fetchProfileFeedThunk({
          profileOwnerId: profileOwnerId,
          loggedUserToken: loggedUserToken,
          silentRefresh: true,
        }),
      );
    }
    return result;
  },
);
