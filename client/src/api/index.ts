import { User, UserProfile, Post, Comment } from '../types';

const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('token');
}

async function request<T>(path: string, options?: RequestInit, isFormData = false): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
      ...options?.headers,
    },
  });

  if (res.status === 204) {
    return undefined as T;
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `Hata: ${res.status}`);
  }

  return data as T;
}

export const api = {
  auth: {
    register: (body: { username: string; email: string; password: string }) =>
      request<{ token: string; user: User }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    login: (body: { username: string; password: string }) =>
      request<{ token: string; user: User }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
  },
  posts: {
    list: () => request<Post[]>('/posts'),
    get: (id: number) => request<Post>(`/posts/${id}`),
    create: (body: FormData) =>
      request<Post>('/posts', { method: 'POST', body: body as any }, true),
    delete: (id: number) => request<void>(`/posts/${id}`, { method: 'DELETE' }),
  },
  comments: {
    list: (postId: number) => request<Comment[]>(`/comments/post/${postId}`),
    create: (postId: number, body: { content: string }) =>
      request<Comment>(`/comments/post/${postId}`, {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    delete: (id: number) => request<void>(`/comments/${id}`, { method: 'DELETE' }),
  },
  users: {
    me: () => request<UserProfile>('/users/me'),
    get: (id: number) => request<UserProfile>(`/users/${id}`),
    posts: (id: number) => request<Post[]>(`/users/${id}/posts`),
    update: (body: FormData) =>
      request<UserProfile>('/users/me', { method: 'PUT', body: body as any }, true),
  },
};
