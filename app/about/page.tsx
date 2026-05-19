import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "About My Matrix Destiny",
  description:
    "Learn about the purpose, educational mission, and content approach behind My Matrix Destiny.",
};

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ContentSection from "../../components/ContentSection";
import PageContainer from "../../components/PageContainer";

export default function AboutPage() {
  return (
    <>
      <Header />

      <PageContainer>
                <h1
          style={{
            fontSize: "48px",
            marginBottom: "20px",
          }}
        >
          About My Matrix Destiny
        </h1>

        <ContentSection title="Our Mission">
          <p style={{ marginBottom: "20px" }}>
            My Matrix Destiny was created to provide structured,
            beginner-friendly educational resources related to Matrix
            Destiny interpretations, compatibility insights, and number
            meanings.
          </p>

          <p>
            The goal of this website is to make Matrix Destiny concepts
            easier to understand through detailed guides, explanations,
            and educational content.
          </p>
        </ContentSection>

        <ContentSection title="Educational Purpose">
          <p>
            The information provided on this website is intended for
            educational and self-reflection purposes only.
          </p>
        </ContentSection>
      </PageContainer>

      <Footer />
    </>
  );
}