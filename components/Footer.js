// components/Footer.js

export default function Footer() {
  return (
    <footer style={{ padding: "20px", textAlign: "center", background: "#f2f2f2" }}>
      <p>© {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
    </footer>
  );
}
