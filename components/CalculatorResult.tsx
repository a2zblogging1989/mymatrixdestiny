
import Link from "next/link";
import {
  calculateLifePathNumber,
  getLifePathMeaning,
} from "../lib/matrixDestiny";


type CalculatorResultProps = {
  birthDate: string;
};

export default function CalculatorResult({
  birthDate,
}: CalculatorResultProps) {
  
const lifePathNumber =
  calculateLifePathNumber(birthDate);

const meaning =
  getLifePathMeaning(lifePathNumber);


  
  
    const formattedDate = new Date(
    birthDate
  ).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div
      style={{
        marginTop: "40px",
        padding: "32px",
        border: "1px solid #e5e5e5",
        borderRadius: "16px",
        maxWidth: "700px",
        marginLeft: "auto",
        marginRight: "auto",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          marginTop: 0,
        }}
      >
        Matrix Destiny Result
      </h2>

      <p
        style={{
          textAlign: "center",
          marginBottom: "32px",
        }}
      >
        Birth Date:
        {" "}
        <strong>{formattedDate}</strong>
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        <div
          style={{
            border: "1px solid #e5e5e5",
            borderRadius: "14px",
            padding: "24px",
            textAlign: "center",
          }}
        >
          <h3>Life Path Number</h3>

          <p
  style={{
    textAlign: "center",
  }}
>
            {lifePathNumber}
          </p>
        </div>

        <div
          style={{
            border: "1px solid #e5e5e5",
            borderRadius: "14px",
            padding: "24px",
            textAlign: "center",
          }}
        >
          <h3>Personality Theme</h3>

          <p
  style={{
    textAlign: "center",
  }}
>
            {meaning.theme}
          </p>
        </div>

        <div
          style={{
            border: "1px solid #e5e5e5",
            borderRadius: "14px",
            padding: "24px",
            textAlign: "center",
          }}
        >
          <h3>Core Strength</h3>

          <p
  style={{
    textAlign: "center",
  }}
>
            {meaning.strength}
          </p>
        </div>

        <div
          style={{
            border: "1px solid #e5e5e5",
            borderRadius: "14px",
            padding: "24px",
            textAlign: "center",
          }}
        >
          <h3>Growth Area</h3>

          <p
  style={{
    textAlign: "center",
  }}
>
            {meaning.growth}
          </p>

          
        </div>    
      </div>
<p
  style={{
    marginTop: "32px",
    lineHeight: "1.9",
    textAlign: "center",
  }}
>
    <div
  style={{
    marginTop: "32px",
    textAlign: "center",
  }}
>
  <h3>
    Related Guide
  </h3>

  <Link
    href={`/blog/matrix-destiny-number-${lifePathNumber}`}
    style={{
      color: "navy",
      fontWeight: 600,
      textDecoration: "underline",
    }}
  >
    View Matrix Destiny Number
    {" "}
    {lifePathNumber}
    {" "}
    Meaning
  </Link>
</div>

  {meaning.description}
</p>
    </div>
  );
}