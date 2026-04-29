import { BracketRound, Tournament } from "@/lib/types";

export const tournaments: Tournament[] = [
  {
    id: "moscow-open-2026",
    title: "Moscow Open 2026",
    city: "Moscow",
    date: "2026-05-12",
    players: 64,
    status: "Registration open",
    discipline: "Pool 9-ball"
  },
  {
    id: "spring-cup-kazan",
    title: "Spring Cup Kazan",
    city: "Kazan",
    date: "2026-05-19",
    players: 48,
    status: "Qualification",
    discipline: "Pool 8-ball"
  }
];

export const bracketByTournament: Record<string, BracketRound[]> = {
  "moscow-open-2026": [
    {
      title: "1/4 finals",
      matches: [
        { id: "m1", player1: "A. Petrov", player2: "I. Smirnov", score: "7:5", winner: "A. Petrov" },
        { id: "m2", player1: "M. Ivanov", player2: "D. Voronov", score: "7:4", winner: "M. Ivanov" }
      ]
    },
    {
      title: "Semi finals",
      matches: [{ id: "m3", player1: "A. Petrov", player2: "M. Ivanov", score: "7:6", winner: "A. Petrov" }]
    },
    {
      title: "Final",
      matches: [{ id: "m4", player1: "A. Petrov", player2: "E. Sokolov", score: "8:6", winner: "A. Petrov" }]
    }
  ]
};

export const ratings = [
  { name: "Alexey Petrov", club: "Moscow Club", points: 2380 },
  { name: "Ivan Smirnov", club: "Volga Cue", points: 2210 },
  { name: "Maksim Ivanov", club: "Ural League", points: 2170 }
];
