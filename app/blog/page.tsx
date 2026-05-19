import type { Metadata } from "next";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import BlogCategorySection from "../../components/BlogCategorySection";
import ArticleCard from "../../components/ArticleCard";
import PageIntro from "../../components/PageIntro";

export const metadata: Metadata = {
  title: "Matrix Destiny Blog",
  description:
    "Educational Matrix Destiny guides, number meanings, compatibility insights, and beginner-friendly interpretations.",
};


export default function BlogPage() {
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
        <PageIntro
  title="Matrix Destiny Blog"
  description="Explore educational guides, interpretations, compatibility insights, and beginner-friendly explanations related to Matrix Destiny concepts."
/>

        <BlogCategorySection title="Beginner Guides">
 <ArticleCard
  title="What Is Matrix Destiny?"
  href="/blog/what-is-matrix-destiny"
  description="Learn the basics of Matrix Destiny charts, interpretations, compatibility insights, and symbolic number meanings."
/>
<ArticleCard
  title="Matrix Destiny Beginner Guide"
  href="/blog/matrix-destiny-beginner-guide"
  description="Beginner-friendly introduction to Matrix Destiny charts, symbolic number meanings, compatibility concepts, and chart reading structures."
/>

</BlogCategorySection>

<BlogCategorySection title="Number Meanings">
  <ArticleCard
  title="Matrix Destiny Number 1 Meaning"
  href="/blog/matrix-destiny-number-1"
  description="Explore personality traits, strengths, leadership tendencies, challenges, and symbolic interpretations connected with Number 1."
/>
<ArticleCard
  title="Matrix Destiny Number 2 Meaning"
  href="/blog/matrix-destiny-number-2"
  description="Learn about the emotional traits, communication styles, relationship tendencies, strengths, and challenges commonly associated with Matrix Destiny Number 2."
/>
<ArticleCard
  title="Matrix Destiny Number 3 Meaning"
  href="/blog/matrix-destiny-number-3"
  description="Explore creativity, communication traits, emotional expression, optimism, strengths, and interpretation meanings associated with Matrix Destiny Number 3."
/>
<ArticleCard
  title="Matrix Destiny Number 4 Meaning"
  href="/blog/matrix-destiny-number-4"
  description="Learn about discipline, structure, stability, work ethic, strengths, challenges, and interpretation meanings associated with Matrix Destiny Number 4."
/>
<ArticleCard
  title="Matrix Destiny Number 5 Meaning"
  href="/blog/matrix-destiny-number-5"
  description="Learn about freedom, adaptability, curiosity, communication traits, strengths, challenges, and interpretation meanings associated with Matrix Destiny Number 5."
/>
<ArticleCard
  title="Matrix Destiny Number 6 Meaning"
  href="/blog/matrix-destiny-number-6"
  description="Learn about responsibility, emotional balance, nurturing energy, relationship traits, strengths, and interpretation meanings associated with Matrix Destiny Number 6."
/>

<ArticleCard
  title="Matrix Destiny Number 7 Meaning"
  href="/blog/matrix-destiny-number-7"
  description="Learn about intuition, spirituality, analysis, emotional depth, strengths, challenges, and interpretation meanings associated with Matrix Destiny Number 7."
/>

<ArticleCard
  title="Matrix Destiny Number 8 Meaning"
  href="/blog/matrix-destiny-number-8"
  description="Learn about ambition, authority, leadership, financial themes, strengths, challenges, and interpretation meanings associated with Matrix Destiny Number 8."
/>

<ArticleCard
  title="Matrix Destiny Number 9 Meaning"
  href="/blog/matrix-destiny-number-9"
  description="Learn about compassion, wisdom, emotional awareness, humanitarian themes, strengths, challenges, and interpretation meanings associated with Matrix Destiny Number 9."
/>

</BlogCategorySection>

<BlogCategorySection title="Chart Interpretation Guides">
  <ArticleCard
    title="How Matrix Destiny Charts Work"
    href="/blog/how-matrix-destiny-charts-work"
    description="Learn how Matrix Destiny charts are structured, how number positions are interpreted, and how symbolic meanings are used in Matrix Destiny systems."
  />
</BlogCategorySection>

<BlogCategorySection title="Compatibility Guides">
  <ArticleCard
    title="Matrix Destiny Compatibility Guide"
    href="/blog/matrix-destiny-compatibility-guide"
    description="Learn how Matrix Destiny compatibility interpretations work, including emotional dynamics, communication styles, relationship tendencies, and energetic balance."
  />
<ArticleCard
  title="How To Read Your Matrix Destiny Chart"
  href="/blog/how-to-read-your-matrix-destiny-chart"
  description="Learn beginner-friendly approaches for reading Matrix Destiny charts including repeating numbers, symbolic positions, and interpretation methods."
/>
<ArticleCard
  title="Missing Numbers In Matrix Destiny"
  href="/blog/missing-numbers-in-matrix-destiny"
  description="Learn about missing numbers in Matrix Destiny charts including symbolic meanings, interpretation approaches, recurring themes, and beginner-friendly insights."
/>

<ArticleCard
  title="Repeating Numbers In Matrix Destiny"
  href="/blog/repeating-numbers-in-matrix-destiny"
  description="Learn about repeating numbers in Matrix Destiny charts including symbolic meanings, dominant energetic themes, interpretation methods, and beginner-friendly insights."
/>

</BlogCategorySection>


                </main>

      <Footer />
    </>
  );
}