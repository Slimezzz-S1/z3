// proxy.ts (project root, or src/)
import { NextResponse, type NextRequest } from "next/server"

export async function proxy(request: NextRequest) {
  const response = NextResponse.next({ request })

  return response
}

export const config = {
  matcher: ["/"],
}