import axios from "axios";

export interface GetProfileProps {
  userLoggedToken: string;
  profileOwnerId: string;
}

export async function getProfile({
  userLoggedToken,
  profileOwnerId,
}: GetProfileProps) {
  try {
    const result = await axios.get(
      `https://growtwitter-api-dny6.onrender.com/users/${profileOwnerId}`,
      {
        headers: {
          Authorization: `Bearer ${userLoggedToken}`,
        },
      },
    );
    return result.data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function followProfile({
  userLoggedToken,
  profileOwnerId,
}: GetProfileProps) {
  try {
    const result = await axios.post(
      "https://growtwitter-api-dny6.onrender.com/followers",
      {
        userId: profileOwnerId,
      },
      {
        headers: {
          Authorization: `Bearer ${userLoggedToken}`,
        },
      },
    );
    console.log(result);
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function unfollowProfile({
  userLoggedToken,
  profileOwnerId,
}: GetProfileProps) {
  try {
    const result = await axios.delete(
      "https://growtwitter-api-dny6.onrender.com/followers",
      {
        data: {
          userId: profileOwnerId,
        },
        headers: {
          Authorization: `Bearer ${userLoggedToken}`,
        },
      },
    );
    console.log(result);
  } catch (error) {
    console.log(error);
    throw error;
  }
}
