import { loginGoogleCallback } from "@lib/data/customer"
import { NextRequest, NextResponse } from "next/server"

// Google redirige aquí tras autenticar. Validamos el código, creamos/recuperamos
// el cliente y guardamos la sesión; luego mandamos a la cuenta (o mostramos error).
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ countryCode: string }> }
) {
  const { countryCode } = await params
  const queryParams = Object.fromEntries(
    request.nextUrl.searchParams.entries()
  )

  const result = await loginGoogleCallback(queryParams)

  const base = request.nextUrl.origin

  if (result?.state === "success") {
    return NextResponse.redirect(`${base}/${countryCode}/account`)
  }

  const errorUrl = new URL(`/${countryCode}/account`, base)
  errorUrl.searchParams.set(
    "google_error",
    result?.state === "error" ? result.error : "unknown"
  )
  return NextResponse.redirect(errorUrl)
}
