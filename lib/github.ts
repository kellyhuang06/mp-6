import { redirect } from "next/dist/server/api-utils";

const { GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, GITHUB_REDIRECT_URI } =

process.env as Record<string, string>;

export type GitHubUser = {
    login: string;
    name: string | null;
    email: string | null;
    avatar_url: string;

};

export function getAuthorizedUrl(state: string) : string {
    const params = new URLSearchParams({
        client_id: GITHUB_CLIENT_ID,
        redirect_uri: GITHUB_REDIRECT_URI,
        scope: "read:user",
        state,
    });
    return `https://github.com/login/oauth/authorize?${params}`;
}

export async function getAccessToken(code: string): Promise<string | undefined> {
    const res = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        cache: "no-store",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
            client_id: GITHUB_CLIENT_ID,
            client_secret: GITHUB_CLIENT_SECRET,
            code,
            redirect_uri: GITHUB_REDIRECT_URI,
        }),
    });
    const data = await res.json();
    
    return data.access_token;

}
export async function getUser(accessToken: string): Promise<GitHubUser>{
    const res = await fetch("https://api.github.com/user", {
        cache: "no-store",
        headers: { Authorization: `Bearer ${accessToken}` },

    });
    return res.json();
}