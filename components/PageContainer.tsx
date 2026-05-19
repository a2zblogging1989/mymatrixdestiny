type PageContainerProps = {
  children: React.ReactNode;
};

export default function PageContainer({
  children,
}: PageContainerProps) {
  return (
    <main
      className="container"
      style={{
        paddingTop: "80px",
      }}
    >
      {children}
    </main>
  );
}