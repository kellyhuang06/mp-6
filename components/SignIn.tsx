export default function SignInLink() {
  return (
    <a
      href="/api/login"
      style={{
        padding: "12px 24px",
        background: "#2bb3b1",
        color: "#fff",
        borderRadius: 8,
        textDecoration: "none",
      }}
    >
      Sign in with GitHub
    </a>
  );
}