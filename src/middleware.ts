// // File: middleware.ts
// import { type NextRequest } from 'next/server';
// import { updateSession } from '@/lib/supabase/middleware';

// export async function middleware(request: NextRequest) {
//   return await updateSession(request);
// }

// export const config = {
//   matcher: [
//     '/dashboard/:path*',
//     '/admin/:path*',
//     '/onboarding/:path*',
//   ],
// };

import { Truck } from "lucide-react";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SITE_SUSPENDED = true; 

export function middleware(request: NextRequest) {
  if (SITE_SUSPENDED) {
    const { pathname } = request.nextUrl;

    // Static files සහ suspended page එක loop වෙන එක නවත්වන්න
    if (
      pathname.startsWith("/_next") ||
      pathname.startsWith("/api") ||
      pathname === "/suspended"
    ) {
      return NextResponse.next();
    }

    return NextResponse.rewrite(new URL("/suspended", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!favicon.ico).*)"],
};