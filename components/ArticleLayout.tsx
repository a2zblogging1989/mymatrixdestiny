import Header from "./Header";
import Footer from "./Footer";
import PageContainer from "./PageContainer";

type ArticleLayoutProps = {
  children: React.ReactNode;
};

export default function ArticleLayout({
  children,
}: ArticleLayoutProps) {
  return (
    <>
      <Header />

<PageContainer>
  <div className="article-content">
    {children}
  </div>
</PageContainer>

      <Footer />
    </>
  );
}