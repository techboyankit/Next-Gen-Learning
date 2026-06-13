export default function ActivityTile() {
  return (
    <article
      className="
      col-span-12
      lg:col-span-4
      rounded-3xl
      bg-zinc-900
      p-6
      "
    >
      <h2 className="font-semibold mb-4">
        Activity
      </h2>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 35 }).map((_, i) => (
          <div
            key={i}
            className="
            h-4
            rounded
            bg-cyan-500/30
            "
          />
        ))}
      </div>
    </article>
  );
}