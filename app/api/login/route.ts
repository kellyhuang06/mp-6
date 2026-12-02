import { NextResponse } from "next/server";
import { getAuthorizedUrl } from "../../../lib/github";

export async function GET() {
    const state = crypto.randomUUID();
    const response = NextResponse.redirect(getAuthorizedUrl(state));
    response.cookies.set("oauth_state", state, {
        httpOnly:true,
        sameSite: "lax",
        maxAge: 600,
    }
    );
    return response;
}