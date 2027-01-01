import { notFound } from "next/navigation";

// Rendering on demand as a static page (not streaming) is what gives a real 404 status.
export function generateStaticParams() {
  return [];
}

// Unknown URLs render the localized not-found page.
export default function UnknownRoute() {
  notFound();
}
