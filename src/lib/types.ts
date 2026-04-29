export type Tournament = {
  id: string;
  slug: string;
  title: string;
  city: string;
  date: string;
  players: number;
  status: string;
  discipline: string;
};

export type Match = {
  id: string;
  player1: string;
  player2: string;
  score?: string;
  winner?: string;
};

export type BracketRound = {
  title: string;
  matches: Match[];
};

export type UserRole = "organizer" | "viewer";

export type SessionUser = {
  username: string;
  role: UserRole;
};

export type StreamItem = {
  id: string;
  title: string;
  url: string;
  platform: "youtube" | "vk";
};
