type Props = {
  title: string;
  value: string;
};

export default function StatCard({
  title,
  value,
}: Props) {
  return (
    <div className="rounded-xl bg-stone-50 p-5 text-center">

      <div className="text-sm text-stone-500">
        {title}
      </div>

      <div className="mt-2 text-3xl font-bold text-stone-800">
        {value}
      </div>

    </div>
  );
}