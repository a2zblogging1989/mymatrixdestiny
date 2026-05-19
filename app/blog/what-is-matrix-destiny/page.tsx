import type { Metadata } from "next";

import ContentSection from "../../../components/ContentSection";
import ArticleHero from "../../../components/ArticleHero";
import ArticleLayout from "../../../components/ArticleLayout";
import Breadcrumbs from "../../../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "What Is Matrix Destiny?",
  description:
    "Learn what Matrix Destiny is, how Matrix Destiny charts work, and how number interpretations are used for self-reflection and compatibility insights.",
};

export default function WhatIsMatrixDestinyPage() {
  return (
    <ArticleLayout>
      <Breadcrumbs
  items={[
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: "What Is Matrix Destiny?",
    },
  ]}
/>
      <ArticleHero
        title="What Is Matrix Destiny?"
        description="Matrix Destiny is a system that interprets birth date number patterns to provide insights into personality traits, strengths, compatibility, emotional tendencies, and recurring life themes."
      />

      <ContentSection title="Understanding Matrix Destiny">
        <p className="article-paragraph">
          Matrix Destiny systems organize birth date numbers into
          structured charts that are interpreted using symbolic meanings
          and numerical relationships.
        </p>

        <p>
          Many people explore Matrix Destiny as a personal reflection
          framework to better understand behavioral patterns,
          motivations, compatibility dynamics, and areas of personal
          growth.
        </p>
      </ContentSection>

      <ContentSection title="How Matrix Destiny Charts Are Used">
        <p className="article-paragraph">
          Matrix Destiny charts are commonly used to explore themes
          related to relationships, communication styles, emotional
          patterns, strengths, challenges, and life direction.
        </p>

        <p>
          Different number combinations are interpreted using structured
          systems and symbolic meanings associated with each numerical
          position.
        </p>
      </ContentSection>

      <ContentSection title="Educational Purpose">
        <p>
          The information provided on this website is intended for
          educational and self-reflection purposes only.
        </p>
      </ContentSection>

      <ContentSection title="Related Guides">
        <ul>
          <li>
            <a href="/blog/matrix-destiny-number-1">
              Matrix Destiny Number 1 Meaning
            </a>
          </li>

          <li>
            <a href="/calculator">
              Matrix Destiny Calculator
            </a>
          </li>

          <li>
            <a href="/blog">
              Matrix Destiny Blog
            </a>
          </li>
        </ul>
      </ContentSection>
    </ArticleLayout>
  );
}