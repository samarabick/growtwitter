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
  loggedloggedUserToken: string;
  silentRefresh?: boolean;
}

export const fetchFollowingFeedThunk = createAsyncThunk(
  "tweet/fetchTweetsFeed",
  async (
    { loggedloggedUserToken }: fetchFollowingFeedThunkProps,
    { dispatch, rejectWithValue },
  ) => {
    try {
      const tweets = await getFollowingFeedService(loggedloggedUserToken);

      dispatch(getHomeFeedSlice(tweets));
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue("Não foi possível buscar tweets");
      }
    }
  },
);

interface fetchProfileFeedThunkProps {
  loggedloggedUserToken: string;
  profileOwnerId: string;
  silentRefresh?: boolean;
}

export const fetchProfileFeedThunk = createAsyncThunk(
  "tweet/fetchTweetsProfile",
  async (
    { loggedloggedUserToken, profileOwnerId }: fetchProfileFeedThunkProps,
    { dispatch },
  ) => {
    const tweets = await getProfileFeedService({
      loggedUserToken: loggedloggedUserToken,
      userId: profileOwnerId,
    });
    dispatch(getProfileFeedSlice(tweets));
  },
);

interface DeleteTweetThunkProps {
  tweetId: string;
  loggedloggedUserToken: string;
  profileOwnerId: string;
  type: string;
}

export const deleteTweetThunk = createAsyncThunk(
  "tweet/deleteTweet",
  async (
    {
      tweetId,
      loggedloggedUserToken,
      profileOwnerId,
      type,
    }: DeleteTweetThunkProps,
    { dispatch },
  ) => {
    await deleteTweetService({
      tweetId,
      loggedloggedUserToken,
    });

    if (type === "home") {
      dispatch(
        fetchFollowingFeedThunk({
          loggedloggedUserToken: loggedloggedUserToken,
          silentRefresh: true,
        }),
      );
    } else {
      dispatch(
        fetchProfileFeedThunk({
          profileOwnerId: profileOwnerId,
          loggedloggedUserToken: loggedloggedUserToken,
          silentRefresh: true,
        }),
      );
    }

    toast.success("Tweet excluído!");
  },
);

interface CreateTweetThunkProps {
  contentTweet: string;
  loggedloggedUserToken: string;
  userId: string;
  type: string;
}

export const createTweetThunk = createAsyncThunk(
  "tweet/createTweet",
  async (
    {
      contentTweet,
      loggedloggedUserToken,
      userId,
      type,
    }: CreateTweetThunkProps,
    { dispatch },
  ) => {
    await createTweetService({
      contentTweet: contentTweet,
      loggedloggedUserToken: loggedloggedUserToken,
    });

    if (type === "/home") {
      dispatch(
        fetchFollowingFeedThunk({
          loggedloggedUserToken: loggedloggedUserToken,
          silentRefresh: true,
        }),
      );
    } else {
      dispatch(
        fetchProfileFeedThunk({
          profileOwnerId: userId,
          loggedloggedUserToken: loggedloggedUserToken,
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
  loggedloggedUserToken: string;
  profileOwnerId: string;
  type?: string;
}

export const replyTweetThunk = createAsyncThunk(
  "tweet/replyTweet",
  async (
    {
      content,
      tweetId,
      loggedloggedUserToken,
      profileOwnerId,
      type,
    }: ReplyTweetThunkProps,
    { dispatch },
  ) => {
    await replyTweetService({
      content: content,
      tweetId: tweetId,
      loggedUserToken: loggedloggedUserToken,
    });
    if (type === "home") {
      dispatch(
        fetchFollowingFeedThunk({
          loggedloggedUserToken: loggedloggedUserToken,
          silentRefresh: true,
        }),
      );
    } else {
      dispatch(
        fetchProfileFeedThunk({
          profileOwnerId: profileOwnerId,
          loggedloggedUserToken: loggedloggedUserToken,
          silentRefresh: true,
        }),
      );
    }
    toast.success("Tweet postado!");
  },
);

interface LikeUnlikeTweetThunkProps {
  tweetId: string;
  loggedloggedUserToken: string;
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
      loggedloggedUserToken,
      type,
      profileOwnerId,
    }: LikeUnlikeTweetThunkProps,
    { dispatch },
  ) => {
    const result = await likeTweetService({
      tweetId: tweetId,
      loggedloggedUserToken: loggedloggedUserToken,
    });
    if (type === "home") {
      dispatch(
        fetchFollowingFeedThunk({
          loggedloggedUserToken: loggedloggedUserToken,
          silentRefresh: true,
        }),
      );
    } else {
      dispatch(
        fetchProfileFeedThunk({
          profileOwnerId: profileOwnerId,
          loggedloggedUserToken: loggedloggedUserToken,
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
      loggedloggedUserToken,
      profileOwnerId,
      type,
    }: LikeUnlikeTweetThunkProps,
    { dispatch },
  ) => {
    const result = await unlikeTweetService({
      tweetId: tweetId,
      loggedloggedUserToken: loggedloggedUserToken,
    });
    if (type === "home") {
      dispatch(
        fetchFollowingFeedThunk({
          loggedloggedUserToken: loggedloggedUserToken,
          silentRefresh: true,
        }),
      );
    } else {
      dispatch(
        fetchProfileFeedThunk({
          profileOwnerId: profileOwnerId,
          loggedloggedUserToken: loggedloggedUserToken,
          silentRefresh: true,
        }),
      );
    }
    return result;
  },
);
