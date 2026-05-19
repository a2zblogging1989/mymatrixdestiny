type ContentSectionProps = {
  title: string;
  children: React.ReactNode;
};

export default function ContentSection({
  title,
  children,
}: ContentSectionProps) {
  return (
    <section
  className="content-section"
      style={{
        marginTop: "100px",
      }}
    >
      <h2
        style={{
          fontSize: "36px",
          marginBottom: "20px",
        }}
      >
        {title}
      </h2>

      <div
        style={{
          fontSize: "18px",
          lineHeight: "1.9",
        }}
      >
        {children}
      </div>
    </section>
  );
}