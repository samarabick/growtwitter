import axios from "axios";

export interface GetProfileProps {
  loggedloggedUserToken: string;
  profileOwnerId: string;
}

export async function getProfile({
  loggedloggedUserToken,
  profileOwnerId,
}: GetProfileProps) {
  try {
    const result = await axios.get(
      `https://growtwitter-api-dny6.onrender.com/users/${profileOwnerId}`,
      {
        headers: {
          Authorization: `Bearer ${loggedloggedUserToken}`,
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
  loggedloggedUserToken,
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
          Authorization: `Bearer ${loggedloggedUserToken}`,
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
  loggedloggedUserToken,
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
          Authorization: `Bearer ${loggedloggedUserToken}`,
        },
      },
    );
    console.log(result);
  } catch (error) {
    console.log(error);
    throw error;
  }
}
