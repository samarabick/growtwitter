import axios from "axios";
// import { type Tweet } from "../../types";

export interface TweetProps {
  tweetId: string;
  loggedloggedUserToken: string;
}

export async function likeTweet({
  tweetId,
  loggedloggedUserToken,
}: TweetProps) {
  try {
    const result = await axios.post(
      "https://growtwitter-api-dny6.onrender.com/likes",
      {
        tweetId: tweetId,
      },
      {
        headers: {
          Authorization: `Bearer ${loggedloggedUserToken}`,
        },
      },
    );
    return result.data;
  } catch (error) {
    console.log(error);
  }
}

export async function unlikeTweet({
  tweetId,
  loggedloggedUserToken,
}: TweetProps) {
  try {
    const result = await axios.delete(
      "https://growtwitter-api-dny6.onrender.com/likes",
      {
        headers: {
          Authorization: `Bearer ${loggedloggedUserToken}`,
        },
        data: {
          tweetId: tweetId,
        },
      },
    );
    return result.data;
  } catch (error) {
    console.log(error);
  }
}

export async function deleteTweet({
  tweetId,
  loggedloggedUserToken,
}: TweetProps) {
  try {
    await axios.delete(
      `https://growtwitter-api-dny6.onrender.com/tweets/${tweetId}`,
      {
        headers: {
          Authorization: `Bearer ${loggedloggedUserToken}`,
        },
      },
    );
  } catch {
    alert("erro");
  }
}

export interface CreateTweetProps {
  contentTweet: string;
  loggedloggedUserToken: string;
}

export async function createTweet({
  contentTweet,
  loggedloggedUserToken,
}: CreateTweetProps) {
  try {
    await axios.post(
      "https://growtwitter-api-dny6.onrender.com/tweets",
      {
        content: contentTweet,
      },
      {
        headers: {
          Authorization: `Bearer ${loggedloggedUserToken}`,
        },
      },
    );
  } catch {
    alert("erro");
  }
}

export interface ReplyTweetProps {
  content: string;
  tweetId: string;
  loggedUserToken: string;
}

export async function replyTweet({
  content,
  tweetId,
  loggedUserToken,
}: ReplyTweetProps) {
  try {
    await axios.post(
      "https://growtwitter-api-dny6.onrender.com/replies",
      {
        content: content,
        replyTo: tweetId,
      },
      {
        headers: {
          Authorization: `Bearer ${loggedUserToken}`,
        },
      },
    );
  } catch (error) {
    console.log(error);
  }
}

export interface FetchProps {
  route: string;
  loggedUserToken: string;
}

export async function getFollowingFeed(loggedUserToken: string) {
  try {
    const result = await axios.get(
      "https://growtwitter-api-dny6.onrender.com/feed",
      {
        headers: {
          Authorization: `Bearer ${loggedUserToken}`,
        },
      },
    );
    return result.data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export interface getProfileFeedProps {
  loggedUserToken: string;
  userId: string;
}

export async function getProfileFeed({
  loggedUserToken,
  userId,
}: getProfileFeedProps) {
  try {
    const result = await axios.get(
      `https://growtwitter-api-dny6.onrender.com/users/${userId}/tweets`,
      {
        headers: {
          Authorization: `Bearer ${loggedUserToken}`,
        },
      },
    );
    return result.data.data;
  } catch (error) {
    console.log(error);
  }
}
