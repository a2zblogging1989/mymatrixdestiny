import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ContentSection from "../../components/ContentSection";

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>

        <ContentSection title="Information Collection">
          <p style={{ marginBottom: "20px" }}>
            This website may collect limited information such as browser
            type, analytics data, and contact form submissions to improve
            user experience and website performance.
          </p>

          <p>
            We do not sell personal information to third parties.
          </p>
        </ContentSection>

        <ContentSection title="Cookies">
          <p>
            This website may use cookies and analytics technologies to
            understand visitor behavior and improve website functionality.
          </p>
        </ContentSection>

        <ContentSection title="Third-Party Services">
          <p>
            Third-party services such as analytics providers or advertising
            partners may use cookies or similar technologies according to
            their own policies.
          </p>
        </ContentSection>
      </main>

      <Footer />
    </>
  );
}