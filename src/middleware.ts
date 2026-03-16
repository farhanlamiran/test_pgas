import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(req: NextRequest) {
    const role = req.cookies.get("role")

    if (!role) {
        return NextResponse.redirect(new URL("/login", req.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/employees/:path*", "/departments/:path*", "/spendings/:path*", "/report"]
}