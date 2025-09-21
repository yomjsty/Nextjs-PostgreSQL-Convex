import { headers } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

const isAuthRoute = [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
];
const isProtectedRoute = ["/dashboard", "/profile", "/email-verified"];

export async function middleware(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    const { pathname } = request.nextUrl;
    const isLoggedIn = !!session?.user;

    const isAuthPath = isAuthRoute.some((route) => pathname.startsWith(route));

    const isProtectedPath = isProtectedRoute.some((route) =>
        pathname.startsWith(route)
    );

    if (isLoggedIn && isAuthPath) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    if (!isLoggedIn && isProtectedPath) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
}
export const config = {
    runtime: "nodejs",
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|api|sitemap.xml|robots.txt).*)",
    ],
};
