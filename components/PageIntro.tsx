type PageIntroProps = {
  title: string;
  description: string;
};

export default function PageIntro({
  title,
  description,
}: PageIntroProps) {
  return (
    <>
      <h1 className="hero-title">
        {title}
      </h1>

      <p className="hero-text">
        {description}
      </p>
    </>
  );
}