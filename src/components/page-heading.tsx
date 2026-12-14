export default function PageHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="page-heading">
      <div className="container">
        <h1>{title}</h1>
        <p className="page-lead">{description}</p>
      </div>
    </div>
  );
}
