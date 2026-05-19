type ArticleCardProps = {
  title: string;
  description: string;
  href: string;
};

export default function ArticleCard({
  title,
  description,
  href,
}: ArticleCardProps) {
  return (
    <article
      style={{
        marginBottom: "30px",
        padding: "24px",
        border: "1px solid #e5e5e5",
        borderRadius: "12px",
      }}
    >
      <h3
        style={{
          marginTop: 0,
        }}
      >
        <a href={href}>
          {title}
        </a>
      </h3>

      <p
        style={{
          marginBottom: 0,
          lineHeight: "1.8",
        }}
      >
        {description}
      </p>
    </article>
  );
}