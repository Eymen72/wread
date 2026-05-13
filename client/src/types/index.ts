export interface User {
  id: number;
  username: string;
  email: string;
  createdAt: string;
}

export interface UserProfile {
  id: number;
  username: string;
  email?: string;
  bio?: string;
  avatarUrl?: string;
  createdAt: string;
  _count: { posts: number; comments: number };
}

export interface Post {
  id: number;
  title: string;
  content: string;
  imageUrl?: string;
  authorId: number;
  author: Pick<User, 'id' | 'username'>;
  createdAt: string;
  updatedAt: string;
  _count?: { comments: number };
  comments?: Comment[];
}

export interface Comment {
  id: number;
  content: string;
  postId: number;
  authorId: number;
  author: Pick<User, 'id' | 'username'>;
  createdAt: string;
  updatedAt: string;
}
