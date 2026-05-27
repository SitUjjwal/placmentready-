import "./PlaceholderPage.css";

export function PlaceholderPage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="placeholder-page">
      <h2 className="placeholder-page__title">{title}</h2>
      <p className="placeholder-page__desc">{description}</p>
    </div>
  );
}
