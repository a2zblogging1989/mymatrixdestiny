import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ContentSection from "../../components/ContentSection";

export default function TermsPage() {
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
          Terms and Conditions
        </h1>

        <ContentSection title="Website Usage">
          <p style={{ marginBottom: "20px" }}>
            By using this website, you agree to use the information and
            resources for personal and educational purposes only.
          </p>

          <p>
            Users should independently evaluate interpretations and
            educational content provided on this website.
          </p>
        </ContentSection>

        <ContentSection title="Content Disclaimer">
          <p>
            The information published on this website is provided for
            educational and informational purposes only and should not be
            considered professional, legal, medical, or financial advice.
          </p>
        </ContentSection>
      </main>

      <Footer />
    </>
  );
}