import { cookies } from "next/headers";
import Card from "@/components/Card";
import Profile from "@/components/Profile";
import SignInLink from "@/components/SignIn";
import { getAccessToken,getUser } from "@/lib/github";

export const dynamic = "force-dynamic";

export default async function Callback({
    searchParams,
}: {
    searchParams: Promise<{ code?: string; state?: string}>;

}){
    const { code, state } = await searchParams;
    const savedState = (await cookies()).get("oauth_state")?.value;
    

    const accessToken = 
    code && state && state === savedState ? await getAccessToken(code) : undefined;

  if (!accessToken) {
    return (
        <Card title="Sign-in failed">
            <SignInLink />
        </Card>
     
    );
  }
  const user = await getUser(accessToken);
  return <Profile user={user} />;
}