import type { GitHubUser } from "@/lib/github";

export default function Profile({ user }: { user: GitHubUser }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        padding: 32,
        background: "#fff",
        borderRadius: 8,
      }}
    >
      <img
        src={user.avatar_url}
        alt=""
        width={96}
        height={96}
        style={{ borderRadius: "50%" }}
      />
      <h1 style={{ fontSize: "1.5rem" }}>{user.name || user.login}</h1>
      <p style={{ color: "#666" }}>@{user.login}</p>
      {user.email && <p style={{ color: "#666" }}>{user.email}</p>}
    </div>
  );
}