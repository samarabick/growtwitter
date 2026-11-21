import axios from "axios";

export interface LoginProps {
  username: string;
  password: string;
}

export async function login({ username, password }: LoginProps) {
  try {
    const result = await axios.post(
      `https://growtwitter-api-dny6.onrender.com/auth/login`,
      { username: username, password: password },
    );
    console.log("service", result.data.data);
    return result.data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export interface CreateNewAccount {
  name: string;
  username: string;
  password: string;
  imageUrl?: string;
}

export async function newAccount({
  name,
  username,
  password,
  imageUrl,
}: CreateNewAccount) {
  try {
    const result = await axios.post(
      `https://growtwitter-api-dny6.onrender.com/auth/register`,
      {
        name: name,
        username: username,
        password: password,
        imageUrl: imageUrl,
      },
    );
    return result.data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

// Envia a foto do upload do pc para hospedar e retornar a URL, já que a API do growtwitter somente aceita URL.
export async function sendPhotoToCloudinary(img: File) {
  try {
    const formData = new FormData();
    formData.append("file", img);
    formData.append("upload_preset", "meowtter");
    const result = await axios.post(
      `https://api.cloudinary.com/v1_1/lwfqp0w7/upload`,
      formData,
    );
    console.log(result);
    return result.data.secure_url;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
