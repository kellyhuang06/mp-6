import Card from "@/components/Card";
import type { GitHubUser } from "@/lib/github";

export default function Profile({ user }: { user: GitHubUser }) {
  return (
    <Card title="Your Information">
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <img
          src={user.avatar_url}
          alt=""
          width={96}
          height={96}
          style={{ borderRadius: "50%", border: "3px solid #2bb3b1" }}
        />
        <div>
          <p style={{ fontWeight: "bold" }}>{user.name ?? "No name set"}</p>
          <p>@{user.login}</p>
          <p style={{ color: "#5b7f7e" }}>Signed in with: GitHub</p>
        </div>
      </div>
    </Card>
  );
}