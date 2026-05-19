type ArticleHeroProps = {
  title: string;
  description: string;
};

export default function ArticleHero({
  title,
  description,
}: ArticleHeroProps) {
  return (
    <>
      <div
  className="muted-text"
  style={{
    marginBottom: "20px",
    fontSize: "14px",
  }}
>
  <p>
    Last updated: May 2026
  </p>

  <p>
    Reviewed by: My Matrix Destiny Editorial Team
  </p>
</div>

      <h1 className="hero-title">
        {title}
      </h1>

      <p className="hero-text">
        {description}
      </p>
    </>
  );
}