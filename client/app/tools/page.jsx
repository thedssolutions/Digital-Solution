import { PageHeader } from "@/components/Content";
import ToolsClient from "./ToolsClient";

export const metadata = {
  title: "Free Marketing Tools",
  description:
    "Use simple browser-based tools from DS Solution for copy length, campaign ROI estimates and UTM links.",
};

export default function ToolsPage() {
  return (
    <>
      <PageHeader
        title="Simple tools for everyday marketing"
        subtitle="Try these lightweight browser-based utilities to plan, check and measure your campaigns."
      />
      <section className="section pt-0">
        <div className="container">
          <ToolsClient />
          <p className="text-text-light mt-8 text-center text-sm">
            Your entries are processed in this page and are not submitted to DS
            Solution.
          </p>
        </div>
      </section>
    </>
  );
}
