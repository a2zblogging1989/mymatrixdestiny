import Link from "next/link";
export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "80px",
        padding: "40px 20px",
        borderTop: "1px solid #e5e5e5",
      }}
    >
      <div
  className="footer-grid"
  style={{
    maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div>
          <h3>My Matrix Destiny</h3>

          <p>
            Educational guides and Matrix Destiny interpretations.
          </p>
        </div>

        <div>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              lineHeight: "2",
            }}
          >
            <li>
              <Link href="/about">About</Link>
            </li>

            <li>
              <Link href="/contact">Contact</Link>
            </li>

            <li>
              <Link href="/privacy-policy">
                Privacy Policy
              </Link>
            </li>

            <li>
              <Link href="/terms">Terms</Link>
            </li>

            <li>
              <Link href="/disclaimer">Disclaimer</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}