import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import "styles/globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
  title: {
    default: "DETODOUNPOCO — Tienda de ropa",
    template: "%s | DETODOUNPOCO",
  },
  description:
    "DETODOUNPOCO — tienda de ropa con piezas únicas. Descubre la nueva colección.",
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="es" data-mode="light">
      <body>
        <main className="relative">{props.children}</main>
      </body>
    </html>
  )
}
