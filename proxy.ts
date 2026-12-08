import { NextRequest, NextResponse } from "next/server";

const LANGS = ["es", "en", "zh", "fr", "nl", "ar", "pt", "it", "ru", "ja", "pl"];
const DEFAULT_LANG = "es";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl; // search = "?utm_…&gclid=…": se conserva en la redirección de idioma

  const firstSegment = pathname.split("/")[1];
  if (LANGS.includes(firstSegment)) {
    return NextResponse.next();
  }

  const cookieLang = request.cookies.get("lang")?.value;
  if (cookieLang && LANGS.includes(cookieLang)) {
    return NextResponse.redirect(
      new URL(`/${cookieLang}${pathname === "/" ? "" : pathname}${search}`, request.url)
    );
  }

  const acceptLang = request.headers.get("accept-language") ?? "";
  const preferred = acceptLang.split(",")[0].trim().slice(0, 2).toLowerCase();
  const detected = LANGS.includes(preferred) ? preferred : DEFAULT_LANG;

  // Idioma por defecto (lo que recibe Google, que no manda Accept-Language): redirección permanente (308),
  // para que la URL sin idioma consolide en /es. Si el idioma sale del navegador, sigue temporal (307).
  // Vary evita que un navegador reutilice la permanente cuando cambia el idioma o la cookie.
  const res = NextResponse.redirect(
    new URL(`/${detected}${pathname === "/" ? "" : pathname}${search}`, request.url),
    detected === DEFAULT_LANG ? 308 : 307
  );
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon\\.ico|images/|euromar-logo\\.|sitemap\\.xml|robots\\.txt|llms\\.txt|pixel\\.js).*)"],
};
