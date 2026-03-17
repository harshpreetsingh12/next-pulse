import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { withPulse } from 'next-pulse'; // This now points to your local package!

export function middleware(request: NextRequest) {
  console.log("MIDDLEWARE WORKING");
  return NextResponse.next();
}

// async function middleware(request: NextRequest) {
//   console.log('glo')
//   return NextResponse.next();
// }

// // Wrapping your dashboard's own middleware with your tool
// export default withPulse(middleware, {
//   apiKey: 'dev_test_123',
//   endpoint: 'http://localhost:3000/api/pulse/ingest'
// });
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};