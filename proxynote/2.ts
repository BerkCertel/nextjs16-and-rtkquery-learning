import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // çok index almıs bı sayfa kaldırılması yerıne baska bır sayfaya yonlendırme ıslemı
  // rewite kullanımı ile ustune yazma yapıyoruz
  if (pathname.startsWith("/about")) {
    return NextResponse.rewrite(new URL("/about-2", request.url));
  }

  // eski home route unu yeni home a yonlendırme ıslemı
  // redirect kullanımı ile baska bı sayfaya yonlendırme yapıyoruz
  if (pathname === "/old-home") {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  return NextResponse.redirect(new URL("/home", request.url));
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

// See "Matching Paths" below to learn more
export const config = {
  matcher: ["/about/:path*", "/old-home"],
};
