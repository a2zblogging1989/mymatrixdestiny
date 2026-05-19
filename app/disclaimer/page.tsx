import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ContentSection from "../../components/ContentSection";

export default function DisclaimerPage() {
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
          Disclaimer
        </h1>

        <ContentSection title="Educational Information">
          <p style={{ marginBottom: "20px" }}>
            The content provided on My Matrix Destiny is intended for
            educational, informational, and self-reflection purposes only.
          </p>

          <p>
            Matrix Destiny interpretations are subjective and should not
            replace professional advice related to health, legal, financial,
            or psychological matters.
          </p>
        </ContentSection>

        <ContentSection title="No Guarantees">
          <p>
            We do not guarantee specific outcomes, predictions, or results
            based on Matrix Destiny interpretations or educational content
            provided on this website.
          </p>
        </ContentSection>
      </main>

      <Footer />
    </>
  );
}