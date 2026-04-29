import { BracketRound, StreamItem } from "@/lib/types";

export type TournamentCard = {
  id: string;
  slug: string;
  title: string;
  federation: string;
  organization: string;
  city: string;
  date: string;
  participants: string[];
  schedule: { time: string; event: string }[];
  results: { match: string; score: string }[];
  streams: StreamItem[];
  bracket: BracketRound[];
};

export const tournaments: TournamentCard[] = [
  {
    id: "t1",
    slug: "moybil-open-spring-2026",
    title: "Moybil Open Spring 2026",
    federation: "Федерация бильярдного спорта РФ",
    organization: "Клуб Green Cue Arena",
    city: "Москва",
    date: "2026-05-03",
    participants: ["А. Петров", "И. Смирнов", "М. Иванов", "Д. Орлов", "Е. Соколов", "В. Леонов", "Р. Кузнецов", "Н. Громов"],
    schedule: [
      { time: "10:00", event: "Регистрация и жеребьевка" },
      { time: "11:00", event: "1/4 финала" },
      { time: "15:00", event: "1/2 финала" },
      { time: "18:00", event: "Финал" },
    ],
    results: [
      { match: "А. Петров vs И. Смирнов", score: "7:5" },
      { match: "М. Иванов vs Д. Орлов", score: "7:4" },
      { match: "А. Петров vs М. Иванов", score: "8:6" },
    ],
    streams: [
      { id: "s1", title: "Table 1 YouTube", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", platform: "youtube" },
      { id: "s2", title: "Table 2 VK", url: "https://vk.com/video-226713676_456239017", platform: "vk" },
    ],
    bracket: [
      {
        title: "1/4 финала",
        matches: [
          { id: "m1", player1: "А. Петров", player2: "И. Смирнов", score: "7:5", winner: "А. Петров" },
          { id: "m2", player1: "М. Иванов", player2: "Д. Орлов", score: "7:4", winner: "М. Иванов" },
        ],
      },
      {
        title: "1/2 финала",
        matches: [{ id: "m3", player1: "А. Петров", player2: "М. Иванов", score: "8:6", winner: "А. Петров" }],
      },
      {
        title: "Финал",
        matches: [{ id: "m4", player1: "А. Петров", player2: "TBD", score: "ожидается" }],
      },
    ],
  },
  {
    id: "t2",
    slug: "gold-cup-kazan-2026",
    title: "Gold Cup Kazan 2026",
    federation: "Федерация Поволжья",
    organization: "Volga Cue Center",
    city: "Казань",
    date: "2026-05-20",
    participants: ["С. Морозов", "В. Антонов", "О. Яковлев", "К. Беляев"],
    schedule: [
      { time: "12:00", event: "Открытие" },
      { time: "12:30", event: "1/2 финала" },
      { time: "16:00", event: "Финал" },
    ],
    results: [{ match: "С. Морозов vs В. Антонов", score: "6:3" }],
    streams: [{ id: "s3", title: "Main table", url: "https://www.youtube.com/watch?v=ysz5S6PUM-U", platform: "youtube" }],
    bracket: [
      {
        title: "1/2 финала",
        matches: [{ id: "m5", player1: "С. Морозов", player2: "В. Антонов", score: "6:3", winner: "С. Морозов" }],
      },
      { title: "Финал", matches: [{ id: "m6", player1: "С. Морозов", player2: "TBD" }] },
    ],
  },
];

export const playerRatings = [
  { id: "a-petrov", name: "А. Петров", club: "Green Cue Arena", points: 1840, city: "Москва" },
  { id: "m-ivanov", name: "М. Иванов", club: "Volga Cue Center", points: 1710, city: "Казань" },
  { id: "s-morozov", name: "С. Морозов", club: "BreakPoint Arena", points: 1665, city: "Санкт-Петербург" },
  { id: "i-smirnov", name: "И. Смирнов", club: "Ural Billiard Hall", points: 1605, city: "Екатеринбург" },
];

export const clubs = [
  { name: "Green Cue Arena", city: "Москва", tables: 14 },
  { name: "Volga Cue Center", city: "Казань", tables: 10 },
  { name: "BreakPoint Arena", city: "Санкт-Петербург", tables: 12 },
];

export const coaches = [
  { name: "Сергей Морозов", experience: "12 лет", focus: "Pool 8-ball, тактика" },
  { name: "Роман Кузнецов", experience: "9 лет", focus: "Русская пирамида" },
  { name: "Виктор Леонов", experience: "7 лет", focus: "Юниорские группы" },
];

export function getTournamentBySlug(slug: string) {
  return tournaments.find((tournament) => tournament.slug === slug);
}

export function getPlayerById(id: string) {
  return playerRatings.find((player) => player.id === id);
}
