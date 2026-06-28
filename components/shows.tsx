const shows = [
  {
    time: "00:00 – 18:00",
    name: "Radio Treby Tidaholm",
  },
  {
    time: "18:00 – 20:00",
    name: "Lokal musik hos Radio Tidaholm",
  },
  {
    time: "20:00 – 24:00",
    name: "Radio Treby Tidaholm",
  },
];

export default function Shows() {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold tracking-tight text-stone-700 md:text-4xl">
          Sändningsschema
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {shows.map((show) => (
            <article
              key={show.time}
              className="rounded-2xl border border-stone-200/70 bg-[#faf8f4] p-6 shadow-sm"
            >
              <p className="text-lg font-semibold text-amber-600">{show.time}</p>
              <p className="mt-2 text-base font-medium leading-snug text-stone-700">
                {show.name}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
