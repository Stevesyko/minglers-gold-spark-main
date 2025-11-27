import { User, Preference, Like, Match, Message } from "./models";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json() as Promise<T>;
}

export const api = {
  auth: {
    login: (payload: { email: string; password: string }) =>
      request<{ user: User }>("/auth/login", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    signup: (payload: Partial<User> & { password: string }) =>
      request<{ user: User }>("/auth/signup", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    logout: () => request<void>("/auth/logout", { method: "POST" }),
    me: () => request<{ user: User }>("/auth/me"),
  },
  preferences: {
    update: (payload: Preference) =>
      request<User>("/preferences", {
        method: "PUT",
        body: JSON.stringify(payload),
      }),
  },
  matches: {
    discover: () => request<User[]>("/matches/discover"),
    like: (payload: { userId: string }) =>
      request<{ match?: Match }>("/matches/like", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    pass: (payload: { userId: string }) =>
      request<void>("/matches/pass", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    list: () => request<Match[]>("/matches"),
  },
  messages: {
    list: (matchId: string) =>
      request<Message[]>(`/matches/${matchId}/messages`),
    send: (matchId: string, content: string) =>
      request<Message>(`/matches/${matchId}/messages`, {
        method: "POST",
        body: JSON.stringify({ content }),
      }),
  },
};

