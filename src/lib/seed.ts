import { prisma } from "@/lib/prisma";

function detectPlatform(url: string): "youtube" | "vk" {
  return /vk\.com|vkvideo\.ru/i.test(url) ? "vk" : "youtube";
}

export async function ensureSeedData() {
  const usersCount = await prisma.user.count();
  if (usersCount === 0) {
    await prisma.user.createMany({
      data: [
        { username: "organizer", password: "organizer123", role: "organizer" },
        { username: "viewer", password: "viewer123", role: "viewer" }
      ]
    });
  }

  const ratingsCount = await prisma.rating.count();
  if (ratingsCount === 0) {
    await prisma.rating.createMany({
      data: [
        { name: "Alexey Petrov", club: "Moscow Club", points: 2380 },
        { name: "Ivan Smirnov", club: "Volga Cue", points: 2210 },
        { name: "Maksim Ivanov", club: "Ural League", points: 2170 }
      ]
    });
  }

  const tournamentCount = await prisma.tournament.count();
  if (tournamentCount > 0) return;

  const tournament = await prisma.tournament.create({
    data: {
      slug: "moscow-open-2026",
      title: "Moscow Open 2026",
      city: "Moscow",
      date: "2026-05-12",
      players: 64,
      status: "Registration open",
      discipline: "Pool 9-ball",
      bracketRounds: {
        create: [
          {
            title: "1/4 finals",
            order: 1,
            matches: {
              create: [
                { player1: "A. Petrov", player2: "I. Smirnov", score: "7:5", winner: "A. Petrov", order: 1 },
                { player1: "M. Ivanov", player2: "D. Voronov", score: "7:4", winner: "M. Ivanov", order: 2 }
              ]
            }
          },
          {
            title: "Semi finals",
            order: 2,
            matches: {
              create: [{ player1: "A. Petrov", player2: "M. Ivanov", score: "7:6", winner: "A. Petrov", order: 1 }]
            }
          },
          {
            title: "Final",
            order: 3,
            matches: {
              create: [{ player1: "A. Petrov", player2: "E. Sokolov", score: "8:6", winner: "A. Petrov", order: 1 }]
            }
          }
        ]
      },
      streams: {
        create: [
          { title: "Table 1 live", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", platform: detectPlatform("https://www.youtube.com/watch?v=dQw4w9WgXcQ") },
          { title: "Table 2 live", url: "https://vkvideo.ru/video-226956510_456239017", platform: detectPlatform("https://vkvideo.ru/video-226956510_456239017") }
        ]
      }
    }
  });

  await prisma.tournament.create({
    data: {
      slug: "spring-cup-kazan",
      title: "Spring Cup Kazan",
      city: "Kazan",
      date: "2026-05-19",
      players: 48,
      status: "Qualification",
      discipline: "Pool 8-ball",
      streams: {
        create: [{ title: "Central table", url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ", platform: detectPlatform("https://www.youtube.com/watch?v=aqz-KE-bpKQ") }]
      }
    }
  });

  void tournament;
}
