import { getPlayerById } from "@/lib/mock-data";

export default function PlayerProfilePage({ params }: { params: { id: string } }) {
  const player = getPlayerById(params.id);

  if (!player) {
    return (
      <main className="content-wrap py-8 sm:py-10">
        <section className="card p-5 sm:p-8">
          <h1 className="text-2xl font-bold text-slate-900">Профиль не найден</h1>
        </section>
      </main>
    );
  }

  return (
    <main className="content-wrap py-8 sm:py-10">
      <section className="card p-5 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-moss-600">Профиль участника</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-4xl">{player.name}</h1>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <p className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700">Клуб: {player.club}</p>
          <p className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700">Город: {player.city}</p>
          <p className="rounded-xl bg-slate-50 p-3 text-sm font-semibold text-slate-800">Рейтинг: {player.points}</p>
        </div>
      </section>
    </main>
  );
}
