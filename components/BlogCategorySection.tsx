type BlogCategorySectionProps = {
  title: string;
  children: React.ReactNode;
};

export default function BlogCategorySection({
  title,
  children,
}: BlogCategorySectionProps) {
  return (
   <section className="section-spacing">
    
      <h2
        style={{
          marginBottom: "20px",
          fontSize: "32px",
        }}
      >
        {title}
      </h2>

      {children}
    </section>
  );
}