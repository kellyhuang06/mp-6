export default function SignInLink() {
  return (
    <a
      href="/api/login"
      style={{
        display: "inline-block",
        padding: "12px 24px",
        background: "#222",
        color: "#fff",
        borderRadius: 6,
        textDecoration: "none",
      }}
    >
      Sign in with GitHub
    </a>
  );
}