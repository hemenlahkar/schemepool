import createMiddleware from 'next-intl/middleware';

// Configure the locales you support
const locales = ['en', 'as', 'hi']; // English, Hindi and Assamese
const defaultLocale = 'en';

// Create the i18n middleware
const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  // Optional: handle locale detection strategies
  localeDetection: true, // automatically detect from Accept-Language header
});

export function middleware(request) {
  // authentication, logging
  return intlMiddleware(request);
}

// Configure which paths should be handled by the middleware
export const config = {
  // Match all pathnames except for:
  // - API routes (/api/*)
  // - Static files (/_next/*, /favicon.ico, etc.)
  // - Public folder (images, etc.)
  matcher: ['/((?!api|_next|.*\\..*).*)']
};