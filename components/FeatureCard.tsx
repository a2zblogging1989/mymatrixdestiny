type FeatureCardProps = {
  title: string;
  description: string;
  href: string;
};

export default function FeatureCard({
  title,
  description,
  href,
}: FeatureCardProps) {
  return (
    <div
      style={{
        padding: "30px",
        border: "1px solid #e5e5e5",
        borderRadius: "12px",
      }}
    >
      <h2
        style={{
          marginTop: 0,
        }}
      >
        <a
          className="card-link"
          href={href}
        >
          {title}
        </a>
      </h2>

      <p>
        {description}
      </p>
    </div>
  );
}