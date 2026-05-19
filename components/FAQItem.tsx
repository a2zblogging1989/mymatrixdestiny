type FAQItemProps = {
  question: string;
  answer: string;
};

export default function FAQItem({
  question,
  answer,
}: FAQItemProps) {
  return (
    <div className="faq-item">
      <h3 className="faq-question">
        {question}
      </h3>

      <p>
        {answer}
      </p>
    </div>
  );
}