import Link from "next/link";

export default function Header() {
  return (
    <header
  className="site-header"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        borderBottom: "1px solid #e5e5e5",
      }}
    >
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "bold",
        }}
      >
        My Matrix Destiny
      </h1>

      <nav>
        <ul
          style={{
            display: "flex",
            gap: "20px",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
         <li>
  <Link className="nav-link" href="/">Home</Link>
</li>

<li>
  <Link className="nav-link" href="/calculator">Calculator</Link>
</li>

<li>
  <Link className="nav-link" href="/blog">Blog</Link>
</li>

<li>
  <Link className="nav-link" href="/about">About</Link>
</li>
<li>
  <Link className="nav-link" href="/contact">Contact</Link>
</li>
        </ul>
      </nav>
    </header>
  );
}