import axios from "axios";

export interface GetProfileProps {
  loggedUserToken: string;
  profileOwnerId: string;
}

export async function getProfile({
  loggedUserToken,
  profileOwnerId,
}: GetProfileProps) {
  try {
    const result = await axios.get(
      `https://growtwitter-api-dny6.onrender.com/users/${profileOwnerId}`,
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

export async function followProfile({
  loggedUserToken,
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
          Authorization: `Bearer ${loggedUserToken}`,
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
  loggedUserToken,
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
          Authorization: `Bearer ${loggedUserToken}`,
        },
      },
    );
    console.log(result);
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function getAllUsers() {
  try {
    const result = await axios.get(
      `https://growtwitter-api-dny6.onrender.com/users`,
    );
    return result.data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
