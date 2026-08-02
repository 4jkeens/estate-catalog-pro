type Props = {
  emoji: string;
  title: string;
  subtitle: string;
};

export default function ActionCard({
  emoji,
  title,
  subtitle,
}: Props) {
  return (
    <button className="rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">

      <div className="text-5xl">
        {emoji}
      </div>

      <h3 className="mt-4 text-xl font-bold">
        {title}
      </h3>

      <p className="mt-2 text-sm text-stone-500">
        {subtitle}
      </p>

    </button>
  );
}