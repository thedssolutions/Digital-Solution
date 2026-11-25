import { getPageMetadata } from "@/lib/pageMetadata";
import PortfolioGallery from "./PortfolioGallery";

export async function generateMetadata() {
  return getPageMetadata("/our-portfolio", {
    title: "Our Work Gallery",
    description:
      "Explore our portfolio of digital experiences crafted with strategy, creativity, and performance to help brands grow and lead.",
    alternates: { canonical: "/our-portfolio" },
  });
}

export default function PortfolioPage() {
  return <PortfolioGallery />;
}
