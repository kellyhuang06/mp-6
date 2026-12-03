import Card from "@/components/Card";
import SignInLink from "@/components/SignIn";

export default function Home() {
  return (
    <Card title="OAuth Demo">
      <p style={{ color: "#5b7f7e" }}>Sign in with your GitHub account</p>
      <SignInLink />
    </Card>
  );
}
