export default function Pills({ items }: { items: string[] }) {
  return (
    <ul className="pills">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
