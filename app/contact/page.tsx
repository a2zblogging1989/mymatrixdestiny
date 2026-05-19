import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ContentSection from "../../components/ContentSection";

export default function ContactPage() {
  return (
    <>
      <Header />

      <main
        style={{
          padding: "80px 20px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            marginBottom: "20px",
          }}
        >
          Contact Us
        </h1>

        <ContentSection title="Get In Touch">
          <p style={{ marginBottom: "20px" }}>
            If you have questions, suggestions, or feedback related to
            Matrix Destiny content and guides, feel free to contact us.
          </p>

          <p>
            Email: contact@mymatrixdestiny.com
          </p>
        </ContentSection>
      </main>

      <Footer />
    </>
  );
}