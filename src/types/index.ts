export type Feed = "profile" | "home" | "logout";

export type Loading = "login" | "newAccount" | "logout";

// Logged User
export type User = {
  username: string;
  id: string;
  token: string;
  image?: string;
};

export type Profile = {
  username: string;
  id: string;
  image?: string;
};

// Owner Profile

export type UserProfile = {
  followers: Author[];
  following: Author[];
  id: string;
  imageUrl: string | null;
  name: string;
  username: string;
};

// Tweets
export type Author = {
  id: string;
  name: string;
  imageUrl: string | null;
  username: string;
  createdAt: string;
  updatedAt: string;
};

export type Like = {
  author: Author;
  createdAt: string;
  updatedAt: string;
};

export interface Tweet {
  id: string;
  content: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  author: Author;
  replies: Tweet[];
  likes: Like[];
}

// Tendencias

export type Cats = {
  id: string;
  name: string;
  image: string;
  activities: string[];
};
